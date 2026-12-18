
import {getTranslations} from 'next-intl/server';
import {Link} from '../../../../i18n/routing';
import {prisma} from '../../../lib/prisma';
import ProductDetails from './ProductDetails';
const validLocales = ['de', 'fa', 'en'] as const;

type Locale = (typeof validLocales)[number];

export default async function ProductPage({
  params
}: {
  params: Promise<{slug: string; locale: string}>;
}) {
  const {slug, locale: requestedLocale} = await params;

  const locale: Locale = validLocales.includes(
    requestedLocale as Locale
  )
    ? (requestedLocale as Locale)
    : 'de';

  const tp = await getTranslations({
    locale,
    namespace: 'ProductPage'
  });
  const product = await prisma.product.findFirst({
    where: {
      id: slug,
      isActive: true
    },
    include: {
      translations: {
        where: {
          locale
        },
        take: 1
      },
      images: {
        orderBy: {
          sortOrder: 'asc'
        },
        take: 1
      },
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
    return (
      <main className="product-not-found">
        <h1>{tp('notFound')}</h1>
        <Link href="/">{tp('back')}</Link>
      </main>
    );
  }

  const name = product.translations[0]?.name ?? product.sku;
  const image = product.images[0]?.url ?? product.image;

  const stock = {
    gold: 0,
    silver: 0
  };

  for (const variant of product.variants) {
    if (variant.color === 'gold' || variant.color === 'silver') {
      stock[variant.color] = variant.stock;
    }
  }

  return (
    <ProductDetails
      id={product.id}
      name={name}
      image={image}
      price={Number(product.price)}
      collection={product.collection}
      stock={stock}
    />
  );
}
