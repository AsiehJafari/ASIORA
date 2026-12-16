
'use client';

'use client';

import {useParams} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '../../../../i18n/routing';
const collections = {
  necklaces: {
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900',
    products: ['classicNecklace']
  },
  bracelets: {
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900',
    products: ['elegantBracelet']
  },
  earrings: {
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900',
    products: ['classicEarrings']
  },
  rings: {
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900',
    products: []
  },
  sets: {
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900',
    products: ['timelessJewelry']
  }
};

const products = {
  classicNecklace: {
    price: 89,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700'
  },
  elegantBracelet: {
    price: 39,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700'
  },
  classicEarrings: {
    price: 49,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700'
  },
  timelessJewelry: {
    price: 69,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700'
  }
};

type CollectionKey = keyof typeof collections;
type ProductKey = keyof typeof products;

export default function CollectionPage() {
  const params = useParams<{slug: string}>();
  const slug = params.slug as CollectionKey;

  const t = useTranslations();
  const locale = useLocale();

  const collection = collections[slug];

  if (!collection) {
    return (
      <main className="collection-page">
        <h1>{t('CollectionPage.notFound')}</h1>
        <Link href="/">{t('ProductPage.back')}</Link>
      </main>
    );
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(price);

  return (
    <main className="collection-page">
      <section className="collection-hero">
        <img src={collection.image} alt="" />
        <div>
          <p className="eyebrow">{t('CollectionPage.eyebrow')}</p>
          <h1>{t(`CollectionPage.items.${slug}`)}</h1>
          <p>{t('CollectionPage.description')}</p>
        </div>
      </section>

      <section className="collection-products section">
        <div className="section-heading">
          <h2>{t('CollectionPage.productsTitle')}</h2>
          <p>
            {collection.products.length}{' '}
            {t('CollectionPage.productCount')}
          </p>
        </div>

        {collection.products.length === 0 ? (
          <p className="empty-collection">
            {t('CollectionPage.comingSoon')}
          </p>
        ) : (
          <div className="product-grid">
            {collection.products.map((key) => {
              const product = products[key as ProductKey];

              return (
                <Link
                  href={`/products/${key}`}
                  className="product-card product-card-link"
                  key={key}
                >
                  <div className="product-image">
                    <img src={product.image} alt={t(`Products.items.${key}`)} />
                    <span className="product-label">
                      {t('Products.label')}
                    </span>
                  </div>

                  <p className="product-category">
                    {t(`CollectionPage.items.${slug}`)}
                  </p>

                  <h3>{t(`Products.items.${key}`)}</h3>

                  <p className="product-price">
                    {formatPrice(product.price)}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
