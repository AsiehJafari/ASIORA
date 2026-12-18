
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client';
import { products } from '../data/products';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const colors = ['gold', 'silver'] as const;

async function main() {
  console.log('Starting ASIORA product seed...');

  for (const item of products) {
    const productNumber = item.id.split('-').pop()!.padStart(3, '0');
    const sku = `ASI-${item.collection.toUpperCase()}-${productNumber}`;

    // 1. Create or update the main product
    const product = await prisma.product.upsert({
      where: { sku },
      update: {
        collection: item.collection,
        price: item.price,
        currency: 'EUR',
        image: item.image,
        material: '316L Stainless Steel',
        isActive: true,
      },
      create: {
        id: item.id,
        sku,
        collection: item.collection,
        price: item.price,
        currency: 'EUR',
        image: item.image,
        material: '316L Stainless Steel',
        isActive: true,
      },
    });

    // 2. Create or update translations
    for (const locale of ['de', 'fa', 'en'] as const) {
      await prisma.productTranslation.upsert({
        where: {
          productId_locale: {
            productId: product.id,
            locale,
          },
        },
        update: {
          name: item.name[locale],
        },
        create: {
          productId: product.id,
          locale,
          name: item.name[locale],
        },
      });
    }

    // 3. Create color variants
    for (const color of colors) {
      const variantSku = `${sku}-${color.toUpperCase()}`;

      await prisma.productVariant.upsert({
        where: {
          productId_color: {
            productId: product.id,
            color,
          },
        },
        update: {
          isActive: true,
        },
        create: {
          productId: product.id,
          sku: variantSku,
          color,
          stock: 0,
          isActive: true,
        },
      });
    }

    // 4. Create or update the primary product image
    const existingImage = await prisma.productImage.findFirst({
      where: {
        productId: product.id,
        isPrimary: true,
      },
    });

    if (existingImage) {
      await prisma.productImage.update({
        where: { id: existingImage.id },
        data: {
          url: item.image,
          altText: item.name.en,
          sortOrder: 0,
        },
      });
    } else {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: item.image,
          altText: item.name.en,
          sortOrder: 0,
          isPrimary: true,
        },
      });
    }

    console.log(`Imported: ${sku}`);
  }

  console.log('--------------------------------');
  console.log(`Products imported: ${products.length}`);
  console.log(`Variants per product: ${colors.length}`);
  console.log('Initial stock per color: 0');
  console.log('ASIORA seed completed successfully!');
}

main()
  .catch((error) => {
    console.error('ASIORA seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
