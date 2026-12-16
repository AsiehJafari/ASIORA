
'use client';

import {useTranslations, useLocale} from 'next-intl';
import {Link, usePathname} from '../../i18n/routing';

const categories = [
  {
    key: 'necklaces',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900'
  },
  {
    key: 'bracelets',
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900'
  },
  {
    key: 'earrings',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900'
  }
];

const products = [
  {
    key: 'classicNecklace',
    category: 'necklaces',
    price: 89,
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700'
  },
  {
    key: 'elegantBracelet',
    category: 'bracelets',
    price: 39,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700'
  },
  {
    key: 'classicEarrings',
    category: 'earrings',
    price: 49,
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700'
  },
  {
    key: 'timelessJewelry',
    category: 'collection',
    price: 69,
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700'
  }
];

const languages = [
  {code: 'de', label: 'DE', name: 'Deutsch'},
  {code: 'fa', label: 'FA', name: 'فارسی'},
  {code: 'en', label: 'EN', name: 'English'}
] as const;

export default function Home() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(price);

  return (
    <main>
      <div className="announcement">
        {t('Announcement')}
      </div>

      <header className="header">
        <a href="#home" className="logo" aria-label="ASIORA home">
          ASIORA
          <span>LUXURY JEWELRY</span>
        </a>

        <nav className="navigation" aria-label="Main navigation">
          <a href="#home">{t('Navigation.home')}</a>
          <a href="#categories">{t('Navigation.collection')}</a>
          <a href="#products">{t('Navigation.newArrivals')}</a>
          <a href="#about">{t('Navigation.about')}</a>
        </nav>

        <div className="header-actions" aria-label="Select language">
          {languages.map((language) => (
            <Link
              key={language.code}
              href={pathname}
              locale={language.code}
              hrefLang={language.code}
              aria-label={language.name}
              aria-current={locale === language.code ? 'page' : undefined}
              className={`language-link ${
                locale === language.code ? 'active' : ''
              }`}
            >
              {language.label}
            </Link>
          ))}
        </div>
      </header>

      <section
        className="hero"
        id="home"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(15,13,11,.72), rgba(15,13,11,.18)), url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=2000')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="hero-content">
          <p className="eyebrow">{t('Hero.eyebrow')}</p>
          <h1>{t('Hero.title')}</h1>
          <p className="hero-description">
            {t('Hero.description')}
          </p>
          <a href="#products" className="gold-button">
            {t('Hero.button')}
          </a>
        </div>

        <div className="hero-bottom">
          <span>{t('Hero.est')}</span>
          <span>{t('Hero.tagline')}</span>
        </div>
      </section>

      <section className="categories section" id="categories">
        <div className="section-heading">
          <p className="eyebrow">{t('Categories.eyebrow')}</p>
          <h2>{t('Categories.title')}</h2>
          <p>{t('Categories.description')}</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href="#products"
              className="category-card"
              key={category.key}
            >
              <img
                src={category.image}
                alt={t(`Categories.${category.key}`)}
                loading="lazy"
                decoding="async"
              />
              <div className="category-overlay">
                <h3>{t(`Categories.${category.key}`)}</h3>
                <p>{t('Categories.subtitle')}</p>
                <span>{t('Categories.explore')} →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="products section" id="products">
        <div className="section-heading">
          <p className="eyebrow">{t('Products.eyebrow')}</p>
          <h2>{t('Products.title')}</h2>
          <p>{t('Products.description')}</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.key}>
  <Link
    href={`/products/${product.key}`}
    className="product-card-link"
  >
    
  
              <div className="product-image">
                <img
                  src={product.image}
                  alt={t(`Products.items.${product.key}`)}
                  loading="lazy"
                  decoding="async"
                />
                <span className="product-label">
                  {t('Products.label')}
                </span>
              </div>

              <p className="product-category">
                {product.category === 'collection'
                  ? t('Products.collection')
                  : t(`Categories.${product.category}`)}
              </p>

              <h3>{t(`Products.items.${product.key}`)}</h3>

              <p className="product-price">
                {formatPrice(product.price)}
              </p>

              </Link>
</article>

          ))}
        </div>
      </section>

      <section className="brand-story" id="about">
        <p className="eyebrow">{t('Story.eyebrow')}</p>
        <h2>{t('Story.title')}</h2>
        <p>{t('Story.description')}</p>
        <a href="#categories" className="text-link">
          {t('Story.link')} →
        </a>
      </section>

      <footer className="footer">
        <a href="#home" className="footer-logo">
          ASIORA
        </a>
        <p>{t('Footer.tagline')}</p>

        <div className="footer-links">
          <a href="#about">{t('Footer.about')}</a>
          <a href="#categories">{t('Footer.collection')}</a>
          <a href="mailto:hello@asiora.com">
            {t('Footer.contact')}
          </a>
        </div>

        <small>{t('Footer.copyright')}</small>
      </footer>
    </main>
  );
}


