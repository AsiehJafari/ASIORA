
import {getTranslations} from 'next-intl/server';
import {Link} from '../../../../i18n/routing';
import {prisma} from '../../../lib/prisma';

const collections = {
  necklaces: {
    image: '/images/products/necklaces/necklace-01.png'
  },
  bracelets: {
    image: '/images/products/bracelets/bracelet-01.png'
  },
  earrings: {
    image: '/images/products/earrings/earring-01.png'
  },
  rings: {
    image: '/images/products/rings/ring-01.png'
  },
  anklets: {
    image: '/images/products/anklets/anklet-01.png'
  },
  sets: {
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1200'
  }
};

const validLocales = ['de', 'fa', 'en'] as const;

type Locale = (typeof validLocales)[number];

type CollectionKey = keyof typeof collections;

export default async function CollectionPage({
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

  const t = await getTranslations({locale});

  const isValidCollection = Object.prototype.hasOwnProperty.call(
    collections,
    slug
  );

  if (!isValidCollection) {
    return (
      <main className="collection-page">
        <h1>{t('CollectionPage.notFound')}</h1>
        <Link href="/">{t('ProductPage.back')}</Link>
      </main>
    );
  }

  const collectionKey = slug as CollectionKey;
  const collection = collections[collectionKey];

  const collectionProducts = await prisma.product.findMany({
    where: {
      collection: collectionKey,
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
      }
    }
  });

  const formatPrice = (price: number | string) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(Number(price));

  return (
    <main className="collection-page">
      <section className="collection-hero">
        <img src={collection.image} alt="" />

        <div>
          <p className="eyebrow">
            {t('CollectionPage.eyebrow')}
          </p>

          <h1>
            {t(`CollectionPage.items.${collectionKey}`)}
          </h1>

          <p>{t('CollectionPage.description')}</p>
        </div>
      </section>

      <section className="collection-products section">
        <div className="section-heading">
          <h2>{t('CollectionPage.productsTitle')}</h2>

          <p>
            {collectionProducts.length}{' '}
            {collectionProducts.length === 1
              ? t('CollectionPage.productSingular')
              : t('CollectionPage.productCount')}
          </p>
        </div>

        <div className="product-grid">
          {collectionProducts.map((product) => {
            const productName =
              product.translations[0]?.name ?? product.sku;

            const productImage =
              product.images[0]?.url ?? product.image;

            return (
              <Link
                href={`/products/${product.id}`}
                className="product-card product-card-link"
                key={product.id}
              >
                <div className="product-image">
                  <img
                    src={productImage}
                    alt={productName}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="product-label">
                    {t('Products.label')}
                  </span>
                </div>

                <p className="product-category">
                  {t(`CollectionPage.items.${collectionKey}`)}
                </p>

                <h3>{productName}</h3>

                <p className="product-price">
                  {formatPrice(product.price.toString())}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
