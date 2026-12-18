
'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Link} from '../../i18n/routing';

const categories = [
  {
    key: 'necklaces',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900'
  },
  {
    key: 'rings',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900'
  },
  {
    key: 'earrings',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900'
  },
  {
    key: 'bracelets',
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900'
  },
  {
    key: 'anklets',
    image:
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900'
  }

] as const;

const featuredProducts = [
  {
    key: 'classicNecklace',
    category: 'necklaces',
    price: 89,
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900'
  },
  {
    key: 'elegantBracelet',
    category: 'bracelets',
    price: 39,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900'
  },
  {
    key: 'classicEarrings',
    category: 'earrings',
    price: 49,
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900'
  },
  {
    key: 'timelessJewelry',
    category: 'collection',
    price: 69,
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900'
  }
];

export default function Home() {
  const t = useTranslations();
  const locale = useLocale();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(price);

  return (
    <main className="asiora-home">
      {/* Hero */}
      <section className="home-hero" id="home">
        <div className="home-hero-image">
         <img
  src="/images/asiora-hero.png"
  alt="مدل با گردنبند و گوشواره ظریف ASIORA"
  fetchPriority="high"
/>

        </div>

        <div className="home-hero-content">
          <p className="home-eyebrow">{t('Hero.eyebrow')}</p>
          <h1>{t('Hero.title')}</h1>
          <p className="home-hero-description">
            {t('Hero.description')}
          </p>

          <a href="#home-categories" className="home-gold-button">
            {t('Hero.button')} <span>←</span>
          </a>

          <div className="home-hero-note">
            <span>{t('Hero.est')}</span>
            <span>{t('Hero.tagline')}</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home-categories" id="home-categories">
        <div className="home-section-heading">
          <p className="home-eyebrow">{t('Categories.eyebrow')}</p>
          <h2>{t('Categories.title')}</h2>
          <p>{t('Categories.description')}</p>
        </div>

        <div className="home-category-grid">
          {categories.map((category) => (
            <Link
              href={`/collections/${category.key}`}
              className="home-category-card"
              key={category.key}
            >
              <div className="home-category-image">
                <img
                  src={category.image}
                  alt={t(`CollectionPage.items.${category.key}`)}
                  loading="lazy"
                />
              </div>

              <h3>{t(`CollectionPage.items.${category.key}`)}</h3>
              <span className="home-category-arrow">←</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Shopping benefits */}
      <section className="home-benefits">
        <div className="home-benefit">
          <span className="home-benefit-icon">♢</span>
          <h3>{t('HomeBenefits.qualityTitle')}</h3>
          <p>{t('HomeBenefits.qualityText')}</p>
        </div>

        <div className="home-benefit">
          <span className="home-benefit-icon">♧</span>
          <h3>{t('HomeBenefits.shippingTitle')}</h3>
          <p>{t('HomeBenefits.shippingText')}</p>
        </div>

        <div className="home-benefit">
          <span className="home-benefit-icon">↻</span>
          <h3>{t('HomeBenefits.returnsTitle')}</h3>
          <p>{t('HomeBenefits.returnsText')}</p>
        </div>

        <div className="home-benefit">
          <span className="home-benefit-icon">♙</span>
          <h3>{t('HomeBenefits.giftTitle')}</h3>
          <p>{t('HomeBenefits.giftText')}</p>
        </div>
      </section>

      {/* Featured products */}
      <section className="home-featured" id="products">
        <div className="home-section-heading">
          <p className="home-eyebrow">{t('Products.eyebrow')}</p>
          <h2>{t('Products.title')}</h2>
          <p>{t('Products.description')}</p>
        </div>

        <div className="home-product-grid">
          {featuredProducts.map((product) => (
            <Link
              href={`/products/${product.key}`}
              className="home-product-card"
              key={product.key}
            >
              <div className="home-product-image">
                <img
                  src={product.image}
                  alt={t(`Products.items.${product.key}`)}
                  loading="lazy"
                />
                <span>{t('Products.label')}</span>
              </div>

              <p className="home-product-category">
                {product.category === 'collection'
                  ? t('Products.collection')
                  : t(`Categories.${product.category}`)}
              </p>

              <h3>{t(`Products.items.${product.key}`)}</h3>
              <p className="home-product-price">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>

        <div className="home-all-products">
          <Link href="/collections/necklaces" className="home-dark-button">
            {t('Products.viewAll')} <span>←</span>
          </Link>
        </div>
      </section>

      {/* Brand story */}
      <section className="home-brand-story" id="about">
        <div className="home-story-image">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000"
            alt="ASIORA jewelry editorial"
            loading="lazy"
          />
        </div>

        <div className="home-story-content">
          <p className="home-eyebrow">{t('Story.eyebrow')}</p>
          <h2>{t('Story.title')}</h2>
          <p>{t('Story.description')}</p>
          <Link href="/collections/necklaces" className="home-story-link">
            {t('Story.link')} ←
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <a href="#home" className="home-footer-logo">
          ASIORA
        </a>
        <p>{t('Footer.tagline')}</p>

        <div className="home-footer-links">
          <a href="#about">{t('Footer.about')}</a>
          <a href="#home-categories">{t('Footer.collection')}</a>
          <a href="mailto:hello@asiora.com">{t('Footer.contact')}</a>
        </div>

        <small>{t('Footer.copyright')}</small>
      </footer>
    </main>
  );
}
