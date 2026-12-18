'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';
import { Link, usePathname } from '../../../i18n/routing';

const languages = [
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'fa', label: 'FA', name: 'فارسی' },
  { code: 'en', label: 'EN', name: 'English' }
] as const;

export default function SiteHeader() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);

  const loadCartCount = useCallback(async () => {
    try {
      const response = await fetch('/api/cart', {
        cache: 'no-store'
      });

      if (!response.ok) return;

      const result = await response.json();

      if (result.success && Array.isArray(result.items)) {
        const count = result.items.reduce(
          (sum: number, item: { quantity: number }) =>
            sum + item.quantity,
          0
        );

        setCartCount(count);
      }
    } catch (error) {
      console.error('Header cart error:', error);
    }
  }, []);

  useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  void loadCartCount();

  window.addEventListener('asiora-cart-updated', loadCartCount);
    return () => {
      window.removeEventListener('asiora-cart-updated', loadCartCount);
    };
  }, [loadCartCount]);

  return (
    <>
      <div className="announcement">
        {t('Announcement')}
      </div>

      <header className="header">
        <Link href="/" className="logo" aria-label="ASIORA home">
          ASIORA
          <span>LUXURY JEWELRY</span>
        </Link>

        <nav className="navigation" aria-label="Main navigation">
          <Link href="/">{t('Navigation.home')}</Link>
          <Link href="/#categories">
            {t('Navigation.collection')}
          </Link>
          <Link href="/#products">
            {t('Navigation.newArrivals')}
          </Link>
          <Link href="/#about">
            {t('Navigation.about')}
          </Link>
        </nav>

        <div className="header-actions">
          <Link
            href="/cart"
            className="header-cart-link"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="18" cy="21" r="1" />
            </svg>

            {cartCount > 0 && (
              <span className="header-cart-count">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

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
    </>
  );
}
