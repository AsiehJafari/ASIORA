import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { prisma } from '../../lib/prisma';

const COOKIE_NAME = 'asiora_guest_token';

async function getOrCreateCart(token: string) {
  let cart = await prisma.cart.findFirst({
    where: {
      guestToken: token,
      status: 'active'
    }
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: {
        guestToken: token,
        status: 'active'
      }
    });
  }

  return cart;
}

// GET: دریافت سبد خرید
export async function GET(request: NextRequest) {
  try {
    let token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json({
        success: true,
        items: [],
        total: 0
      });
    }

    const cart = await prisma.cart.findFirst({
      where: {
        guestToken: token,
        status: 'active'
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                translations: true,
                images: {
                  orderBy: { sortOrder: 'asc' },
                  take: 1
                }
              }
            },
            variant: true
          }
        }
      }
    });

    if (!cart) {
      return NextResponse.json({
        success: true,
        items: [],
        total: 0
      });
    }
const requestedLocale = request.nextUrl.searchParams.get('locale');
const allowedLocales = ['de', 'fa', 'en'];

const cartLocale = allowedLocales.includes(requestedLocale || '')
  ? requestedLocale
  : request.cookies.get('NEXT_LOCALE')?.value || 'de';
    const items = cart.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name:
        item.product.translations.find(
          (translation) =>
            translation.locale ===
cartLocale
        )?.name ?? item.product.sku,
      image: item.product.images[0]?.url ?? item.product.image,
      color: item.variant?.color ?? null,
      quantity: item.quantity,
      unitPrice: Number(item.unitPrice),
      subtotal: Number(item.unitPrice) * item.quantity
    }));

    const total = items.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );

    return NextResponse.json({
      success: true,
      items,
      total
    });
  } catch (error) {
    console.error('Cart GET error:', error);

    return NextResponse.json(
      { success: false, message: 'Could not load cart.' },
      { status: 500 }
    );
  }
}

// POST: افزودن محصول به سبد خرید
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const productId = body.productId;
    const color = body.color;
    const quantity = Number(body.quantity ?? 1);

    if (
      typeof productId !== 'string' ||
      !['gold', 'silver'].includes(color) ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      quantity > 99
    ) {
      return NextResponse.json(
        { success: false, message: 'Invalid product, color or quantity.' },
        { status: 400 }
      );
    }

    const product = await prisma.product.findFirst({
      where: {
        id: productId,
        isActive: true
      }
    });

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found.' },
        { status: 404 }
      );
    }

    const variant = await prisma.productVariant.findFirst({
      where: {
        productId,
        color,
        isActive: true
      }
    });

    if (!variant) {
      return NextResponse.json(
        { success: false, message: 'Selected color is unavailable.' },
        { status: 404 }
      );
    }

    const unitPrice = variant.price ?? product.price;

    let token = request.cookies.get(COOKIE_NAME)?.value;
    const isNewToken = !token;

    if (!token) {
      token = randomUUID();
    }

    const result = await prisma.$transaction(async (tx) => {
      let cart = await tx.cart.findFirst({
        where: {
          guestToken: token,
          status: 'active'
        }
      });

      if (!cart) {
        cart = await tx.cart.create({
          data: {
            guestToken: token!,
            status: 'active'
          }
        });
      }

      const existingItem = await tx.cartItem.findFirst({
        where: {
          cartId: cart.id,
          productId,
          variantId: variant.id
        }
      });

      const newQuantity =
        (existingItem?.quantity ?? 0) + quantity;

      const currentVariant = await tx.productVariant.findUnique({
        where: { id: variant.id }
      });

      if (
        !currentVariant ||
        !currentVariant.isActive ||
        currentVariant.stock < newQuantity
      ) {
        throw new Error('INSUFFICIENT_STOCK');
      }

      if (existingItem) {
        await tx.cartItem.update({
          where: { id: existingItem.id },
          data: {
            quantity: newQuantity,
            unitPrice
          }
        });
      } else {
        await tx.cartItem.create({
          data: {
            cartId: cart.id,
            productId,
            variantId: variant.id,
            quantity,
            unitPrice
          }
        });
      }

      return {
        cartId: cart.id,
        quantity: newQuantity
      };
    });

    const response = NextResponse.json({
      success: true,
      message: 'Product added to cart.',
      ...result
    });

    if (isNewToken) {
      response.cookies.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30
      });
    }

    return response;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === 'INSUFFICIENT_STOCK'
    ) {
      return NextResponse.json(
        { success: false, message: 'Insufficient stock.' },
        { status: 409 }
      );
    }

    console.error('Cart POST error:', error);

    return NextResponse.json(
      { success: false, message: 'Could not add product to cart.' },
      { status: 500 }
    );
  }
}

// DELETE: حذف محصول از سبد خرید
export async function DELETE(request: NextRequest) {
  try {
    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Cart not found.' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const itemId = body.itemId;

    if (typeof itemId !== 'string' || !itemId.trim()) {
      return NextResponse.json(
        { success: false, message: 'Invalid cart item.' },
        { status: 400 }
      );
    }

    const cart = await prisma.cart.findFirst({
      where: {
        guestToken: token,
        status: 'active'
      }
    });

    if (!cart) {
      return NextResponse.json(
        { success: false, message: 'Cart not found.' },
        { status: 404 }
      );
    }

    const item = await prisma.cartItem.findFirst({
      where: {
        id: itemId,
        cartId: cart.id
      }
    });

    if (!item) {
      return NextResponse.json(
        { success: false, message: 'Item not found.' },
        { status: 404 }
      );
    }

    await prisma.cartItem.delete({
      where: { id: item.id }
    });

    return NextResponse.json({
      success: true,
      message: 'Item removed from cart.'
    });
  } catch (error) {
    console.error('Cart DELETE error:', error);

    return NextResponse.json(
      { success: false, message: 'Could not remove item.' },
      { status: 500 }
    );
  }
}
