
'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '../../../i18n/routing';

type CartItem = {
  id: string;
  productId: string;
  name: string;
  image: string;
  color: string | null;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

const euCountries = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI',
  'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'
];

const countries = euCountries.map((code) => ({
  code,
  name: new Intl.DisplayNames(['de'], { type: 'region' }).of(code) || code
})).sort((a, b) => a.name.localeCompare(b.name));

export default function CartPage() {
  const locale = useLocale();
  const t = useTranslations('CartPage');

  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
const [country, setCountry] = useState('DE');

useEffect(() => {
  const savedCountry = localStorage.getItem('asiora-shipping-country');

  if (savedCountry) {
    setCountry(savedCountry);
  }
}, []);

function handleCountryChange(value: string) {
  setCountry(value);
  localStorage.setItem('asiora-shipping-country', value);
}
  const isGermany = country === 'DE';
  const shippingThreshold = isGermany ? 69 : 129;
  const shippingRate = isGermany ? 4.90 : 9.90;

  const shippingCost =
    total === 0 || total >= shippingThreshold ? 0 : shippingRate;

  const grandTotal = total + shippingCost;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(price);

  async function loadCart() {
    try {
      setLoading(true);

      const response = await fetch('/api/cart', {
        cache: 'no-store'
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error('Could not load cart');
      }

      setItems(result.items);
      setTotal(result.total);
      setError('');
    } catch (err) {
      console.error(err);
      setError(t('error'));
    } finally {
      setLoading(false);
    }
  }

  async function removeItem(itemId: string) {
    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ itemId })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error('Could not remove item');
      }

      await loadCart();
    } catch (err) {
      console.error(err);
      setError(t('error'));
    }
  }

  useEffect(() => {
    void loadCart();
  }, []);

  if (loading) {
    return <main className="cart-page"><p>{t('loading')}</p></main>;
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <p className="cart-eyebrow">ASIORA — LUXURY JEWELRY</p>
        <h1>{t('title')}</h1>

        {error && <p className="cart-error">{error}</p>}

        {items.length === 0 ? (
          <section className="cart-empty">
            <div className="cart-empty-icon">
              <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M12 22h40l-4 31H16l-4-31Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M23 25v-7a9 9 0 0 1 18 0v7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M25 36c3 4 11 4 14 0" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>

            <p className="cart-empty-kicker">A LITTLE LUXURY AWAITS</p>
            <h2>{t('empty')}</h2>
            <p className="cart-empty-description">
              {t('emptyDescription')}
            </p>

            <Link className="cart-continue-button" href="/">
              {t('continueShopping')}
              <span aria-hidden="true">→</span>
            </Link>

            <div className="cart-empty-benefits">
              <div><span>✧</span><p>{t('benefitQuality')}</p></div>
              <div><span>◇</span><p>{t('benefitShipping')}</p></div>
              <div><span>♡</span><p>{t('benefitReturns')}</p></div>
            </div>
          </section>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h2>{item.name}</h2>
                    <p>
                      {t('color')}: {item.color === 'gold' ? t('gold') : t('silver')}
                    </p>
                    <p>{t('quantity')}: {item.quantity}</p>
                    <button type="button" onClick={() => removeItem(item.id)}>
                      {t('remove')}
                    </button>
                  </div>

                  <strong>{formatPrice(item.subtotal)}</strong>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>{t('summary')}</h2>

              <div className="cart-country">
                <label htmlFor="cart-country">
                  Lieferland / Shipping destination
                </label>
                <select
                  id="cart-country"
                  value={country}
onChange={(event) => handleCountryChange(event.target.value)}
                >
                  {countries.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span>{t('subtotal')}</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <div className="cart-shipping">
                <span>{t('shipping')}</span>
                <strong>
                  {shippingCost === 0
                    ? t('freeShipping')
                    : formatPrice(shippingCost)}
                </strong>
              </div>

              <div className="cart-total">
                <span>{t('total')}</span>
                <strong>{formatPrice(grandTotal)}</strong>
              </div>

              <p>
                {total >= shippingThreshold
                  ? t('freeShippingMessage')
                  : `${formatPrice(shippingThreshold - total)} bis zum kostenlosen Versand.`}
              </p>

              <p className="cart-shipping-policy-note">
                {isGermany
                  ? 'Deutschland: 4,90 € Versand, kostenlos ab 69 €.'
                  : 'EU: 9,90 € Versand, kostenlos ab 129 €.'}
              </p>

              <button type="button" disabled>
                {t('checkout')}
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
