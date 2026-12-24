import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../../mail/mail.service';
import {
  ChangePasswordDto,
  ForgotPasswordDto,
  LoginDto,
  RegisterDto,
  ResetPasswordDto,
} from './dto/auth.dto';
import { Role } from '@prisma/client';

const BCRYPT_ROUNDS = 12;
// Version of the Terms and Privacy Policy that customers accept. Change this
// date whenever either document changes in a way that needs fresh consent.
const POLICY_VERSION = '2026-12-24';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly mail: MailService,
  ) {}

  private async hash(value: string) {
    return bcrypt.hash(value, BCRYPT_ROUNDS);
  }

  private async compare(value: string, hash: string) {
    return bcrypt.compare(value, hash);
  }

  private signAccess(user: { id: string; email: string; role: Role }) {
    return this.jwt.sign(
      { sub: user.id, email: user.email, role: user.role },
      {
        secret: this.config.getOrThrow<string>('jwt.accessSecret'),
        expiresIn: this.config.get<string>('jwt.accessExpires') || '15m',
      },
    );
  }

  private async issueRefreshToken(
    userId: string,
    meta?: { userAgent?: string; ipAddress?: string },
  ) {
    const token = randomBytes(48).toString('hex');
    const days = 7;
    const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    await this.prisma.refreshToken.create({
      data: {
        token,
        userId,
        expiresAt,
        userAgent: meta?.userAgent,
        ipAddress: meta?.ipAddress,
      },
    });
    return token;
  }

  private sanitize(user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string | null;
    role: Role;
    avatarUrl: string | null;
    emailVerified: boolean;
    phone?: string | null;
  }) {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      avatarUrl: user.avatarUrl,
      emailVerified: user.emailVerified,
      phone: user.phone ?? null,
    };
  }

  /**
   * DPDP: keep a record of what the customer agreed to and when. The Terms and
   * Privacy consent is required at signup; marketing consent is optional and
   * only given when the customer ticks the separate box.
   */
  private async recordConsent(
    userId: string,
    email: string,
    dto: RegisterDto,
  ) {
    if (!dto.acceptedPolicies) return;
    try {
      const entries = [
        {
          userId,
          action: 'CONSENT_TERMS_PRIVACY',
          entity: 'User',
          entityId: userId,
          metadata: { policyVersion: POLICY_VERSION, source: 'register' },
        },
      ];
      if (dto.marketingConsent) {
        entries.push({
          userId,
          action: 'CONSENT_MARKETING',
          entity: 'User',
          entityId: userId,
          metadata: { policyVersion: POLICY_VERSION, source: 'register' },
        });
      }
      await this.prisma.auditLog.createMany({ data: entries });
      if (dto.marketingConsent) {
        await this.prisma.newsletterSubscriber.upsert({
          where: { email },
          create: { email },
          update: { isActive: true, unsubscribedAt: null },
        });
      }
    } catch (err) {
      this.logger.error(
        `Could not record consent for user ${userId}: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }
  }

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (existing) throw new ConflictException('Email already registered');

    const passwordHash = await this.hash(dto.password);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase(),
        passwordHash,
        firstName: dto.firstName,
        lastName: dto.lastName,
        phone: dto.phone,
      },
    });

    await this.recordConsent(user.id, user.email, dto);

    const verifyToken = randomBytes(32).toString('hex');
    await this.prisma.emailVerificationToken.create({
      data: {
        email: user.email,
        token: verifyToken,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });
    // Fire-and-forget: never let a slow/unreachable SMTP server delay or fail registration
    this.mail
      .sendVerificationEmail(user.email, verifyToken)
      .catch(() => undefined);

    const accessToken = this.signAccess(user);
    const refreshToken = await this.issueRefreshToken(user.id);

    return {
      user: this.sanitize(user),
      accessToken,
      refreshToken,
    };
  }

  async login(
    dto: LoginDto,
    meta?: { userAgent?: string; ipAddress?: string },
  ) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid email or password');
    }
    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account is not active');
    }
    const ok = await this.compare(dto.password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid email or password');

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const accessToken = this.signAccess(user);
    const refreshToken = await this.issueRefreshToken(user.id, meta);
    return { user: this.sanitize(user), accessToken, refreshToken };
  }

  async refresh(refreshToken: string) {
    const stored = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });
    if (!stored || stored.expiresAt < new Date()) {
      if (stored)
        await this.prisma.refreshToken.delete({ where: { id: stored.id } });
      throw new UnauthorizedException('Invalid refresh token');
    }
    if (stored.user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account inactive');
    }
    await this.prisma.refreshToken.delete({ where: { id: stored.id } });
    const accessToken = this.signAccess(stored.user);
    const newRefresh = await this.issueRefreshToken(stored.user.id, {
      userAgent: stored.userAgent || undefined,
      ipAddress: stored.ipAddress || undefined,
    });
    return {
      user: this.sanitize(stored.user),
      accessToken,
      refreshToken: newRefresh,
    };
  }

  async logout(refreshToken?: string) {
    if (refreshToken) {
      await this.prisma.refreshToken.deleteMany({
        where: { token: refreshToken },
      });
    }
    return { message: 'Logged out' };
  }

  async logoutAll(userId: string) {
    await this.prisma.refreshToken.deleteMany({ where: { userId } });
    return { message: 'Logged out from all devices' };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });

    // Keep the same response for known and unknown emails to prevent account enumeration.
    if (user) {
      const token = randomBytes(32).toString('hex');
      await this.prisma.passwordResetToken.create({
        data: {
          email: user.email,
          token,
          expiresAt: new Date(Date.now() + 60 * 60 * 1000),
        },
      });

      // Await the mail provider so delivery failures are detected internally.
      // Never expose account existence or delivery status in the public response.
      const delivered = await this.mail.sendPasswordResetEmail(
        user.email,
        token,
      );
      if (!delivered) {
        await this.prisma.passwordResetToken.delete({ where: { token } });
      }
    }

    return {
      message:
        'If an account exists, a reset link will be sent when email delivery is available.',
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const record = await this.prisma.passwordResetToken.findUnique({
      where: { token: dto.token },
    });
    if (!record || record.used || record.expiresAt < new Date()) {
      throw new BadRequestException('Invalid or expired reset token');
    }
    const passwordHash = await this.hash(dto.password);
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { email: record.email },
        data: { passwordHash },
      }),
      this.prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { used: true },
      }),
      this.prisma.refreshToken.deleteMany({
        where: { user: { email: record.email } },
      }),
    ]);
    return { message: 'Password updated successfully' };
  }

  async verifyEmail(token: string) {
    const record = await this.prisma.emailVerificationToken.findUnique({
      where: { token },
    });
    if (!record || record.expiresAt < new Date()) {
      throw new BadRequestException('Invalid or expired verification token');
    }
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { email: record.email },
        data: { emailVerified: true, emailVerifiedAt: new Date() },
      }),
      this.prisma.emailVerificationToken.delete({ where: { id: record.id } }),
    ]);
    return { message: 'Email verified successfully' };
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user?.passwordHash)
      throw new BadRequestException('Password login not available');
    const ok = await this.compare(dto.currentPassword, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Current password is incorrect');
    const passwordHash = await this.hash(dto.newPassword);
    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });
    await this.prisma.refreshToken.deleteMany({ where: { userId } });
    return { message: 'Password changed successfully' };
  }

  async validateGoogleUser(profile: {
    googleId: string;
    email?: string;
    firstName: string;
    lastName?: string;
    avatarUrl?: string;
    emailVerified?: boolean;
  }) {
    const email = profile.email?.trim().toLowerCase();
    if (!email) throw new BadRequestException('Google account has no email');
    if (profile.emailVerified !== true) {
      throw new UnauthorizedException('Google email address is not verified');
    }

    // Resolve the Google identity first. Only link by email after Google has
    // supplied a verified email claim, preventing unverified account takeover.
    let user = await this.prisma.user.findUnique({
      where: { googleId: profile.googleId },
    });

    if (!user) {
      const emailUser = await this.prisma.user.findUnique({ where: { email } });
      if (emailUser) {
        if (emailUser.status !== 'ACTIVE') {
          throw new UnauthorizedException('Account is inactive');
        }
        if (emailUser.googleId && emailUser.googleId !== profile.googleId) {
          throw new ConflictException(
            'This email is linked to another Google account',
          );
        }
        user = await this.prisma.user.update({
          where: { id: emailUser.id },
          data: {
            googleId: profile.googleId,
            emailVerified: true,
            emailVerifiedAt: emailUser.emailVerifiedAt || new Date(),
            avatarUrl: emailUser.avatarUrl || profile.avatarUrl,
          },
        });
      } else {
        user = await this.prisma.user.create({
          data: {
            email,
            googleId: profile.googleId,
            firstName: profile.firstName,
            lastName: profile.lastName,
            avatarUrl: profile.avatarUrl,
            emailVerified: true,
            emailVerifiedAt: new Date(),
          },
        });
      }
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account is inactive');
    }

    const accessToken = this.signAccess(user);
    const refreshToken = await this.issueRefreshToken(user.id);
    return { user: this.sanitize(user), accessToken, refreshToken };
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatarUrl: true,
        role: true,
        emailVerified: true,
        createdAt: true,
      },
    });
    if (!user) throw new UnauthorizedException();
    return user;
  }
}
