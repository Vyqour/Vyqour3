import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { paginate, paginationMeta } from '../../common/dto/pagination.dto';
import { Prisma, Role, UserStatus } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async updateProfile(
    userId: string,
    data: {
      firstName?: string;
      lastName?: string;
      phone?: string;
      avatarUrl?: string;
    },
  ) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatarUrl: true,
        role: true,
        emailVerified: true,
      },
    });
  }

  /**
   * DPDP right of access: everything we hold about the signed-in customer,
   * as one JSON document. Secrets (password hash, tokens) and payment gateway
   * identifiers are deliberately left out.
   */
  async exportMyData(userId: string) {
    const [
      user,
      addresses,
      orders,
      wishlist,
      reviews,
      supportTickets,
      notifications,
      consentLogs,
    ] = await Promise.all([
      this.prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          avatarUrl: true,
          emailVerified: true,
          createdAt: true,
          lastLoginAt: true,
        },
      }),
      this.prisma.address.findMany({ where: { userId } }),
      this.prisma.order.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        select: {
          orderNumber: true,
          status: true,
          paymentStatus: true,
          paymentMethod: true,
          subtotal: true,
          discountAmount: true,
          shippingAmount: true,
          taxAmount: true,
          total: true,
          couponCode: true,
          trackingNumber: true,
          carrier: true,
          createdAt: true,
          items: {
            select: {
              productName: true,
              variantLabel: true,
              quantity: true,
              unitPrice: true,
              totalPrice: true,
            },
          },
        },
      }),
      this.prisma.wishlistItem.findMany({
        where: { userId },
        select: {
          createdAt: true,
          product: { select: { name: true, slug: true } },
        },
      }),
      this.prisma.review.findMany({
        where: { userId },
        select: {
          rating: true,
          title: true,
          body: true,
          createdAt: true,
          product: { select: { name: true } },
        },
      }),
      this.prisma.supportTicket.findMany({
        where: { userId },
        select: {
          ticketNumber: true,
          subject: true,
          description: true,
          status: true,
          createdAt: true,
          messages: {
            select: { body: true, isStaff: true, createdAt: true },
          },
        },
      }),
      this.prisma.notification.findMany({
        where: { userId },
        select: { type: true, title: true, body: true, createdAt: true },
      }),
      this.prisma.auditLog.findMany({
        where: { userId, action: { startsWith: 'CONSENT' } },
        select: { action: true, metadata: true, createdAt: true },
      }),
    ]);
    if (!user) throw new NotFoundException('User not found');
    return {
      exportedAt: new Date().toISOString(),
      user,
      addresses,
      orders,
      wishlist,
      reviews,
      supportTickets,
      notifications,
      consentLogs,
    };
  }

  /**
   * DPDP right to erasure. Personal details are removed or anonymised.
   * Orders (and the addresses they ship to) are kept only because tax and
   * accounting law requires us to keep transaction records. Technical copies
   * of the customer's details that were sent to the fulfilment partner are
   * cleared right away for finished orders; copies for orders still in
   * progress are cleared by the retention job once the order is finished.
   */
  async deleteAccount(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, role: true },
    });
    if (!user) throw new NotFoundException('User not found');
    if (user.role === Role.SUPER_ADMIN) {
      throw new BadRequestException(
        'The owner account cannot be deleted from here',
      );
    }
    const originalEmail = user.email;
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: {
          status: UserStatus.DELETED,
          deletedAt: new Date(),
          email: `deleted+${userId}@vyqour.invalid`,
          passwordHash: null,
          googleId: null,
          firstName: 'Deleted',
          lastName: null,
          phone: null,
          avatarUrl: null,
          emailVerified: false,
          emailVerifiedAt: null,
        },
      }),
      this.prisma.refreshToken.deleteMany({ where: { userId } }),
      this.prisma.wishlistItem.deleteMany({ where: { userId } }),
      this.prisma.recentlyViewed.deleteMany({ where: { userId } }),
      this.prisma.notification.deleteMany({ where: { userId } }),
      this.prisma.cart.deleteMany({ where: { userId } }),
      this.prisma.address.deleteMany({
        where: {
          userId,
          shippingOrders: { none: {} },
          billingOrders: { none: {} },
        },
      }),
      this.prisma.newsletterSubscriber.updateMany({
        where: { email: originalEmail.toLowerCase() },
        data: { isActive: false, unsubscribedAt: new Date() },
      }),
      this.prisma.passwordResetToken.deleteMany({
        where: { email: originalEmail },
      }),
      this.prisma.emailVerificationToken.deleteMany({
        where: { email: originalEmail },
      }),
      // Copies held in the technical tables for this customer's finished orders.
      this.prisma.$executeRaw`
        UPDATE "qikink_api_logs" SET "requestBody" = NULL, "responseBody" = NULL
        WHERE "orderId" IN (
          SELECT "id" FROM "orders"
          WHERE "userId" = ${userId}
            AND "status"::text IN ('DELIVERED', 'CANCELLED', 'REFUNDED', 'RETURNED'))`,
      this.prisma.$executeRaw`
        UPDATE "qikink_jobs" SET "payload" = NULL, "result" = NULL
        WHERE "orderId" IN (
          SELECT "id" FROM "orders"
          WHERE "userId" = ${userId}
            AND "status"::text IN ('DELIVERED', 'CANCELLED', 'REFUNDED', 'RETURNED'))`,
      this.prisma.$executeRaw`
        UPDATE "qikink_webhook_events" SET "payload" = '{}'::jsonb
        WHERE "orderId" IN (
          SELECT "id" FROM "orders"
          WHERE "userId" = ${userId}
            AND "status"::text IN ('DELIVERED', 'CANCELLED', 'REFUNDED', 'RETURNED'))`,
      this.prisma.$executeRaw`
        UPDATE "orders" SET "qikinkPayload" = NULL, "qikinkResponse" = NULL
        WHERE "userId" = ${userId}
          AND "status"::text IN ('DELIVERED', 'CANCELLED', 'REFUNDED', 'RETURNED')`,
      this.prisma.auditLog.create({
        data: {
          userId,
          action: 'ACCOUNT_ERASURE',
          entity: 'User',
          entityId: userId,
        },
      }),
    ]);
    return { message: 'Account deleted' };
  }

  async adminList(query: {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
  }) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const { skip, take } = paginate(page, limit);
    const where: Prisma.UserWhereInput = {
      status: { not: UserStatus.DELETED },
    };
    if (query.role) where.role = query.role as Role;
    if (query.search) {
      where.OR = [
        { email: { contains: query.search, mode: 'insensitive' } },
        { firstName: { contains: query.search, mode: 'insensitive' } },
        { lastName: { contains: query.search, mode: 'insensitive' } },
      ];
    }
    const [data, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          role: true,
          status: true,
          emailVerified: true,
          createdAt: true,
          lastLoginAt: true,
          _count: { select: { orders: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take,
      }),
      this.prisma.user.count({ where }),
    ]);
    return { data, meta: paginationMeta(total, page, limit) };
  }

  async adminUpdateRole(id: string, role: Role) {
    if (role === Role.SUPER_ADMIN)
      throw new BadRequestException('Cannot assign SUPER_ADMIN');
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    if (user.role === Role.SUPER_ADMIN)
      throw new BadRequestException('The owner role cannot be changed');
    return this.prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, email: true, role: true, status: true },
    });
  }

  async adminUpdateStatus(id: string, status: UserStatus) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    if (user.role === Role.SUPER_ADMIN)
      throw new BadRequestException('The owner account status cannot be changed');
    return this.prisma.user.update({
      where: { id },
      data: { status },
      select: { id: true, email: true, role: true, status: true },
    });
  }
}
