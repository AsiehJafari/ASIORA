
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma';

const COOKIE_NAME = 'asiora_guest_token';

const EU_COUNTRIES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI',
  'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'
];

const shippingRules: Record<string, {
  rate: number;
  freeFrom: number;
}> = {
  DE: { rate: 4.90, freeFrom: 69 },
};

for (const country of EU_COUNTRIES) {
  if (country !== 'DE') {
    shippingRules[country] = {
      rate: 9.90,
      freeFrom: 129,
    };
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Cart not found.' },
        { status: 404 }
      );
    }

    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
  return NextResponse.json(
    { success: false, message: 'Invalid request body.' },
    { status: 400 }
  );
}

    const {
      email,
      phone,
      firstName,
      lastName,
      street,
      houseNumber,
      postalCode,
      city,
      country,
      paymentMethod,
    } = body;

    if (
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof phone !== 'string' ||
      !phone.trim() ||
      typeof firstName !== 'string' ||
      !firstName.trim() ||
      typeof lastName !== 'string' ||
      !lastName.trim() ||
      typeof street !== 'string' ||
      !street.trim() ||
      typeof houseNumber !== 'string' ||
      !houseNumber.trim() ||
      typeof postalCode !== 'string' ||
      !postalCode.trim() ||
      typeof city !== 'string' ||
      !city.trim() ||
      typeof country !== 'string' ||
      !EU_COUNTRIES.includes(country) ||
!['paypal', 'stripe'].includes(paymentMethod)
    ) {
      return NextResponse.json(
        { success: false, message: 'Invalid checkout information.' },
        { status: 400 }
      );
    }

    // فعلاً فقط سفارش آزمایشی؛ پرداخت واقعی فعال نیست.
    const cart = await prisma.cart.findFirst({
      where: {
        guestToken: token,
        status: 'active',
      },
      include: {
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Your cart is empty.' },
        { status: 400 }
      );
    }

    const unavailableItem = cart.items.find((item) =>
      !item.product.isActive ||
      !item.variant ||
      !item.variant.isActive ||
      item.variant.stock < item.quantity
    );

    if (unavailableItem) {
      return NextResponse.json(
        { success: false, message: 'A product is unavailable or has insufficient stock.' },
        { status: 409 }
      );
    }

    const subtotal = cart.items.reduce((sum, item) => {
      const price = Number(item.variant?.price ?? item.product.price);
      return sum + price * item.quantity;
    }, 0);

    const shippingRule = shippingRules[country];
    const shippingCost =
      subtotal >= shippingRule.freeFrom ? 0 : shippingRule.rate;

    const total = Number((subtotal + shippingCost).toFixed(2));

    // تا مشخص‌شدن وضعیت مالیاتی، سفارش قابل پرداخت یا نهایی نمی‌سازیم.
    return NextResponse.json({
      success: true,
      mode: 'preview',
      message: 'Checkout information validated successfully. No order or payment has been created.',
      summary: {
        subtotal: Number(subtotal.toFixed(2)),
        shippingCost,
        total,
        currency: 'EUR',
        itemCount: cart.items.length,
        paymentMethod,
      },
    });
  } catch (error) {
    console.error('Checkout validation error:', error);

    return NextResponse.json(
      { success: false, message: 'Checkout validation failed.' },
      { status: 500 }
    );
  }
}
