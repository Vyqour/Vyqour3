import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';

const cartInclude = {
  items: {
    include: {
      product: {
        include: {
          images: { where: { isPrimary: true }, take: 1 },
        },
      },
      variant: true,
    },
    orderBy: { createdAt: 'desc' as const },
  },
};

// Shipping is based on Qikink's per-order shipping cost (about 64 for the first
// 500 g by air, including GST). Both values can be changed with environment
// variables on the API without a code change.
function envNumber(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}
const FLAT_SHIPPING = envNumber(process.env.SHIPPING_FLAT, 70);
// 0 means no order-value based free shipping. Free shipping coupons still work.
const FREE_SHIPPING_MIN = envNumber(process.env.FREE_SHIPPING_MIN, 0);

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  private async getOrCreateCart(userId?: string, sessionId?: string) {
    if (userId) {
      let cart = await this.prisma.cart.findUnique({
        where: { userId },
        include: cartInclude,
      });
      if (!cart) {
        cart = await this.prisma.cart.create({
          data: { userId },
          include: cartInclude,
        });
      }
      return cart;
    }
    if (!sessionId)
      throw new BadRequestException('sessionId required for guest cart');
    let cart = await this.prisma.cart.findUnique({
      where: { sessionId },
      include: cartInclude,
    });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { sessionId },
        include: cartInclude,
      });
    }
    return cart;
  }

  async getCart(userId?: string, sessionId?: string) {
    const cart = await this.getOrCreateCart(userId, sessionId);
    return this.withTotals(cart);
  }

  async addItem(dto: AddToCartDto, userId?: string, sessionId?: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
      include: { variants: true },
    });
    if (!product || product.status !== 'ACTIVE') {
      throw new NotFoundException('Product not available');
    }
    if (product.variants.length > 0 && !dto.variantId) {
      throw new BadRequestException('Please select a valid product variant');
    }

    const cart = await this.getOrCreateCart(userId, sessionId);
    const existing = cart.items.find(
      (i) =>
        i.productId === dto.productId &&
        i.variantId === (dto.variantId || null),
    );
    const nextQuantity = (existing?.quantity || 0) + dto.quantity;

    if (dto.variantId) {
      const variant = product.variants.find((v) => v.id === dto.variantId);
      if (!variant || !variant.isActive)
        throw new BadRequestException('Selected variant is not available');
      if (variant.stock < nextQuantity) {
        throw new BadRequestException(
          `Only ${variant.stock} unit(s) are available for this variant`,
        );
      }
    }

    if (existing) {
      await this.prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: nextQuantity },
      });
    } else {
      await this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId: dto.productId,
          variantId: dto.variantId,
          quantity: dto.quantity,
        },
      });
    }
    return this.getCart(userId, sessionId);
  }

  async updateItem(
    itemId: string,
    dto: UpdateCartItemDto,
    userId?: string,
    sessionId?: string,
  ) {
    const cart = await this.getOrCreateCart(userId, sessionId);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) throw new NotFoundException('Cart item not found');
    if (dto.quantity === 0) {
      await this.prisma.cartItem.delete({ where: { id: itemId } });
    } else {
      if (item.product.status !== 'ACTIVE') {
        throw new BadRequestException('This product is no longer available');
      }
      if (item.variantId && (!item.variant || !item.variant.isActive)) {
        throw new BadRequestException(
          'This product variant is no longer available',
        );
      }
      if (item.variant && item.variant.stock < dto.quantity) {
        throw new BadRequestException(
          `Only ${item.variant.stock} unit(s) are available for this variant`,
        );
      }
      await this.prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity: dto.quantity },
      });
    }
    return this.getCart(userId, sessionId);
  }

  async removeItem(itemId: string, userId?: string, sessionId?: string) {
    const cart = await this.getOrCreateCart(userId, sessionId);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) throw new NotFoundException('Cart item not found');
    await this.prisma.cartItem.delete({ where: { id: itemId } });
    return this.getCart(userId, sessionId);
  }

  async clear(userId?: string, sessionId?: string) {
    const cart = await this.getOrCreateCart(userId, sessionId);
    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    await this.prisma.cart.update({
      where: { id: cart.id },
      data: { couponCode: null },
    });
    return this.getCart(userId, sessionId);
  }

  async applyCoupon(code: string, userId?: string, sessionId?: string) {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });
    const now = new Date();
    if (!coupon || !coupon.isActive)
      throw new BadRequestException('Invalid coupon');
    if (coupon.expiresAt < now || coupon.startsAt > now) {
      throw new BadRequestException('Coupon is not active');
    }
    if (coupon.usageLimit != null && coupon.usageCount >= coupon.usageLimit) {
      throw new BadRequestException('Coupon usage limit reached');
    }
    if (userId && coupon.perUserLimit > 0) {
      const priorUses = await this.prisma.order.count({
        where: { userId, couponCode: coupon.code },
      });
      if (priorUses >= coupon.perUserLimit) {
        throw new BadRequestException(
          'You have already used this coupon the maximum number of times',
        );
      }
    }
    const cart = await this.getOrCreateCart(userId, sessionId);
    const current = await this.withTotals(cart);
    if (
      coupon.minOrderAmount &&
      current.summary.subtotal < Number(coupon.minOrderAmount)
    ) {
      throw new BadRequestException(
        `This coupon requires a minimum order value of ${Number(coupon.minOrderAmount).toFixed(0)}`,
      );
    }
    await this.prisma.cart.update({
      where: { id: cart.id },
      data: { couponCode: coupon.code },
    });
    return this.getCart(userId, sessionId);
  }

  async mergeGuestCart(userId: string, sessionId: string) {
    const guest = await this.prisma.cart.findUnique({
      where: { sessionId },
      include: { items: true },
    });
    if (!guest?.items.length) return this.getCart(userId);
    const userCart = await this.getOrCreateCart(userId);
    for (const item of guest.items) {
      const product = await this.prisma.product.findUnique({
        where: { id: item.productId },
        include: { variants: true },
      });
      if (!product || product.status !== 'ACTIVE') {
        throw new BadRequestException(
          'A guest-cart product is no longer available',
        );
      }
      if (product.variants.length > 0 && !item.variantId) {
        throw new BadRequestException(
          'A guest-cart item is missing its variant',
        );
      }
      const existing = userCart.items.find(
        (i) => i.productId === item.productId && i.variantId === item.variantId,
      );
      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant || !variant.isActive) {
          throw new BadRequestException(
            'A guest-cart item variant is no longer available',
          );
        }
        const needed = (existing?.quantity || 0) + item.quantity;
        if (variant.stock < needed) {
          throw new BadRequestException(
            `Only ${variant.stock} unit(s) are available for this variant`,
          );
        }
      }
      if (existing) {
        await this.prisma.cartItem.update({
          where: { id: existing.id },
          data: { quantity: existing.quantity + item.quantity },
        });
      } else {
        await this.prisma.cartItem.create({
          data: {
            cartId: userCart.id,
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          },
        });
      }
    }
    await this.prisma.cartItem.deleteMany({ where: { cartId: guest.id } });
    await this.prisma.cart.delete({ where: { id: guest.id } });
    return this.getCart(userId);
  }

  private async withTotals(
    cart: Awaited<ReturnType<typeof this.getOrCreateCart>>,
  ) {
    let subtotal = 0;
    const items = cart.items.map((item) => {
      const unit =
        item.variant?.price != null
          ? Number(item.variant.price)
          : Number(item.product.basePrice);
      const lineTotal = unit * item.quantity;
      subtotal += lineTotal;
      return { ...item, unitPrice: unit, lineTotal };
    });

    let discountAmount = 0;
    let coupon = null as Awaited<
      ReturnType<typeof this.prisma.coupon.findUnique>
    > | null;
    if (cart.couponCode) {
      const candidate = await this.prisma.coupon.findUnique({
        where: { code: cart.couponCode },
      });
      const now = new Date();
      let withinPerUserLimit = true;
      if (candidate && cart.userId && candidate.perUserLimit > 0) {
        const priorUses = await this.prisma.order.count({
          where: { userId: cart.userId, couponCode: candidate.code },
        });
        withinPerUserLimit = priorUses < candidate.perUserLimit;
      }
      const eligible = Boolean(
        candidate &&
        candidate.isActive &&
        candidate.startsAt <= now &&
        candidate.expiresAt >= now &&
        (candidate.usageLimit == null ||
          candidate.usageCount < candidate.usageLimit) &&
        withinPerUserLimit &&
        (!candidate.minOrderAmount ||
          subtotal >= Number(candidate.minOrderAmount)),
      );
      if (eligible && candidate) {
        coupon = candidate;
        if (coupon.type === 'PERCENTAGE') {
          discountAmount = (subtotal * Number(coupon.value)) / 100;
          if (coupon.maxDiscount != null) {
            discountAmount = Math.min(
              discountAmount,
              Number(coupon.maxDiscount),
            );
          }
        } else if (coupon.type === 'FIXED') {
          discountAmount = Math.min(Number(coupon.value), subtotal);
        }
      }
    }

    const payable = subtotal - discountAmount;
    const shippingAmount =
      coupon?.type === 'FREE_SHIPPING' ||
      (FREE_SHIPPING_MIN > 0 && payable >= FREE_SHIPPING_MIN)
        ? 0
        : FLAT_SHIPPING;
    const taxAmount =
      Math.round((subtotal - discountAmount) * 0.05 * 100) / 100; // 5% GST simplified
    const total = Math.max(
      0,
      subtotal - discountAmount + shippingAmount + taxAmount,
    );

    return {
      ...cart,
      items,
      summary: {
        subtotal: round2(subtotal),
        discountAmount: round2(discountAmount),
        shippingAmount: round2(shippingAmount),
        taxAmount: round2(taxAmount),
        total: round2(total),
        currency: 'INR',
        itemCount: items.reduce((s, i) => s + i.quantity, 0),
        couponCode: coupon?.code || null,
      },
    };
  }
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
