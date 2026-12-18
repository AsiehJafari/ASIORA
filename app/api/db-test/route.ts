
import { NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const product = await prisma.product.findFirst({
      where: {
        id,
        isActive: true
      },
      select: {
        id: true,
        price: true,
        variants: {
          where: {
            isActive: true
          },
          select: {
            color: true,
            stock: true
          }
        }
      }
    });

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      product: {
        id: product.id,
        price: Number(product.price),
        variants: product.variants
      }
    });
  } catch (error) {
    console.error('Product inventory API error:', error);

    return NextResponse.json(
      { success: false, message: 'Could not load product inventory' },
      { status: 500 }
    );
  }
}
