
'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '../../../i18n/routing';

type Locale = 'de' | 'fa' | 'en';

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

export default function CheckoutForm({ locale }: { locale: Locale }) {
  const t = useTranslations('CheckoutPage');

  const [paymentMethod, setPaymentMethod] =
  useState<'paypal' | 'stripe'>('paypal');
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [country, setCountry] = useState('DE');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
const [submitting, setSubmitting] = useState(false);
const [submitMessage, setSubmitMessage] = useState('');
  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(price);

  const countryNames = useMemo(
    () => new Intl.DisplayNames([locale], { type: 'region' }),
    [locale]
  );

  const countries = useMemo(
    () => euCountries
      .map((code) => ({
        code,
        name: countryNames.of(code) || code
      }))
      .sort((a, b) => a.name.localeCompare(b.name, locale)),
    [countryNames, locale]
  );

  const isGermany = country === 'DE';
  const shippingThreshold = isGermany ? 69 : 129;
  const shippingRate = isGermany ? 4.90 : 9.90;

  const shippingCost =
    total === 0 || total >= shippingThreshold ? 0 : shippingRate;

  const grandTotal = total + shippingCost;

  useEffect(() => {
    const savedCountry = localStorage.getItem('asiora-shipping-country');

    if (savedCountry && euCountries.includes(savedCountry)) {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setCountry(savedCountry);
}

    async function loadCart() {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/cart?locale=${locale}`,
          { cache: 'no-store' }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error('Could not load cart');
        }

        setItems(result.items);
        setTotal(Number(result.total));
      } catch (err) {
        console.error(err);
        setError(locale === 'fa'
          ? 'بارگذاری سبد خرید ناموفق بود.'
          : locale === 'de'
            ? 'Der Warenkorb konnte nicht geladen werden.'
            : 'Could not load your cart.');
      } finally {
        setLoading(false);
      }
    }

    void loadCart();
  }, [locale]);

  function handleCountryChange(value: string) {
    setCountry(value);
    localStorage.setItem('asiora-shipping-country', value);
  }
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setSubmitting(true);
  setSubmitMessage('');
  setError('');

  const formData = new FormData(event.currentTarget);

  const payload = {
    email: String(formData.get('email') || ''),
    phone: String(formData.get('phone') || ''),
    firstName: String(formData.get('firstName') || ''),
    lastName: String(formData.get('lastName') || ''),
    street: String(formData.get('street') || ''),
    houseNumber: String(formData.get('houseNumber') || ''),
    postalCode: String(formData.get('postalCode') || ''),
    city: String(formData.get('city') || ''),
    country: String(formData.get('country') || ''),
    paymentMethod,
  };

  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Checkout failed.');
    }

    setSubmitMessage(
      locale === 'fa'
        ? `اطلاعات تأیید شد. مبلغ نهایی: ${formatPrice(result.summary.total)}`
        : locale === 'de'
          ? `Daten erfolgreich geprüft. Gesamtbetrag: ${formatPrice(result.summary.total)}`
          : `Information validated. Total: ${formatPrice(result.summary.total)}`
    );
  } catch (error) {
    console.error('Checkout error:', error);

    setError(
      locale === 'fa'
        ? 'بررسی اطلاعات ناموفق بود. لطفاً دوباره تلاش کن.'
        : locale === 'de'
          ? 'Die Daten konnten nicht geprüft werden. Bitte erneut versuchen.'
          : 'Could not validate checkout information. Please try again.'
    );
  } finally {
    setSubmitting(false);
  }
}
  return (
    <form
  className="checkout-form"
  onSubmit={handleSubmit}
      dir={locale === 'fa' ? 'rtl' : 'ltr'}
    >
      <div className="checkout-main">
        <section className="checkout-card">
          <div className="checkout-card-heading">
            <span className="checkout-step">01</span>
            <div>
              <h2>{t('contact')}</h2>
              <p>{t('email')}</p>
            </div>
          </div>

          <div className="checkout-fields">
            <label className="checkout-field full-width">
              <span>{t('email')}</span>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                required
                autoComplete="email"
              />
            </label>

            <label className="checkout-field full-width">
              <span>{t('phone')}</span>
              <input
                type="tel"
                name="phone"
                placeholder="+49"
                required
                autoComplete="tel"
              />
            </label>
          </div>
        </section>

        <section className="checkout-card">
          <div className="checkout-card-heading">
            <span className="checkout-step">02</span>
            <div>
              <h2>{t('shippingAddress')}</h2>
              <p>{t('country')}</p>
            </div>
          </div>

          <div className="checkout-fields">
            <label className="checkout-field">
              <span>{t('firstName')}</span>
              <input name="firstName" required autoComplete="given-name" />
            </label>

            <label className="checkout-field">
              <span>{t('lastName')}</span>
              <input name="lastName" required autoComplete="family-name" />
            </label>

           <label className="checkout-field">
  <span>{t('street')}</span>
  <input
    name="street"
    required
    autoComplete="address-line1"
    placeholder="Musterstraße"
  />
</label>

<label className="checkout-field">
  <span>{t('houseNumber')}</span>
  <input
    name="houseNumber"
    required
    autoComplete="off"
    placeholder="12A"
  />
</label>

            <label className="checkout-field">
              <span>{t('postalCode')}</span>
              <input name="postalCode" required autoComplete="postal-code" />
            </label>

            <label className="checkout-field">
              <span>{t('city')}</span>
              <input name="city" required autoComplete="address-level2" />
            </label>

            <label className="checkout-field full-width">
              <span>{t('country')}</span>
              <select
                name="country"
                value={country}
                onChange={(event) => handleCountryChange(event.target.value)}
                required
              >
                {countries.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="checkout-card">
          <div className="checkout-card-heading">
            <span className="checkout-step">03</span>
            <div>
              <h2>{t('payment')}</h2>
              <p>{t('paymentNote')}</p>
            </div>
          </div>

          <div className="checkout-payment-options">

  {/* PayPal */}
  <label
    className={`checkout-payment-option ${
      paymentMethod === 'paypal' ? 'selected' : ''
    }`}
  >
    <input
      type="radio"
      name="payment"
      value="paypal"
      checked={paymentMethod === 'paypal'}
      onChange={() => setPaymentMethod('paypal')}
    />

    <span className="payment-radio"></span>

    <span className="payment-option-content">
      <strong>PayPal</strong>
      <small>
        {locale === 'fa'
          ? 'پرداخت امن با پی‌پال'
          : locale === 'de'
            ? 'Sicher bezahlen mit PayPal'
            : 'Pay securely with PayPal'}
      </small>
    </span>

    <span className="payment-symbol">P</span>
  </label>

  {/* Stripe */}
  <label
    className={`checkout-payment-option ${
      paymentMethod === 'stripe' ? 'selected' : ''
    }`}
  >
    <input
      type="radio"
      name="payment"
      value="stripe"
      checked={paymentMethod === 'stripe'}
      onChange={() => setPaymentMethod('stripe')}
    />

    <span className="payment-radio"></span>

    <span className="payment-option-content">
      <strong>Stripe</strong>
      <small>
        {locale === 'fa'
          ? 'پرداخت با کارت بانکی'
          : locale === 'de'
            ? 'Sicher bezahlen mit Kreditkarte'
            : 'Secure credit and debit card payment'}
      </small>
    </span>

    <span className="payment-symbol">S</span>
  </label>

</div>
        </section>
      </div>

      <aside className="checkout-summary">
        <div className="checkout-summary-inner">
          <span className="checkout-summary-eyebrow">ASIORA</span>
          <h2>{t('summary')}</h2>

          {loading ? (
            <p>{locale === 'fa' ? 'در حال بارگذاری...' : locale === 'de' ? 'Wird geladen...' : 'Loading...'}</p>
          ) : error ? (
            <p>{error}</p>
          ) : items.length === 0 ? (
            <div className="checkout-summary-placeholder">
              <span className="checkout-summary-icon">◇</span>
              <p>{locale === 'fa' ? 'سبد خرید شما خالی است.' : locale === 'de' ? 'Ihr Warenkorb ist leer.' : 'Your cart is empty.'}</p>
              <Link href="/collections/necklaces">
                {locale === 'fa' ? 'ادامه خرید' : locale === 'de' ? 'Weiter einkaufen' : 'Continue shopping'}
              </Link>
            </div>
          ) : (
            <>
              <div className="checkout-order-items">
                {items.map((item) => (
                  <div className="checkout-order-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="checkout-order-item-info">
                      <strong>{item.name}</strong>
                      <small>
                        {item.color === 'gold' ? t('gold') : t('silver')} · {item.quantity}
                      </small>
                      <small>{formatPrice(item.unitPrice)} / {locale === 'fa' ? 'عدد' : locale === 'de' ? 'Stück' : 'item'}</small>
                    </div>
                    <strong>{formatPrice(item.subtotal)}</strong>
                  </div>
                ))}
              </div>

              <div className="checkout-price-row">
                <span>{locale === 'fa' ? 'جمع محصولات' : locale === 'de' ? 'Zwischensumme' : 'Subtotal'}</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <div className="checkout-price-row">
                <span>{locale === 'fa' ? 'هزینه ارسال' : locale === 'de' ? 'Versandkosten' : 'Shipping'}</span>
                <strong>
                  {shippingCost === 0
                    ? t('freeShipping')
                    : formatPrice(shippingCost)}
                </strong>
              </div>

              <div className="checkout-price-total">
                <span>{locale === 'fa' ? 'مبلغ نهایی' : locale === 'de' ? 'Gesamtsumme' : 'Total'}</span>
                <strong>{formatPrice(grandTotal)}</strong>
              </div>

              <p className="checkout-free-shipping-note">
                {total >= shippingThreshold
                  ? (locale === 'fa' ? 'ارسال سفارش شما رایگان است.' : locale === 'de' ? 'Kostenloser Versand für Ihre Bestellung.' : 'Your order qualifies for free shipping.')
                  : (locale === 'fa'
                    ? `${formatPrice(shippingThreshold - total)} تا ارسال رایگان باقی مانده است.`
                    : locale === 'de'
                      ? `${formatPrice(shippingThreshold - total)} bis zum kostenlosen Versand.`
                      : `${formatPrice(shippingThreshold - total)} until free shipping.`)}
              </p>
            </>
          )}

          <div className="checkout-secure">
            <span>♧</span>
            <p>{t('secureNote')}</p>
          </div>

         <button
  className="checkout-place-order"
  type="submit"
  disabled={loading || submitting || items.length === 0}
>
  {submitting
    ? (locale === 'fa' ? 'در حال بررسی...' : locale === 'de' ? 'Wird geprüft...' : 'Checking...')
    : (locale === 'fa' ? 'بررسی اطلاعات سفارش' : locale === 'de' ? 'Bestelldaten prüfen' : 'Validate order details')}
  <span>→</span>
</button>

{submitMessage && (
  <p className="checkout-success">{submitMessage}</p>
)}

{error && (
  <p className="checkout-error">{error}</p>
)}

          <p className="checkout-coming-soon">
            {t('paymentComingSoon')}
          </p>
        </div>
      </aside>
    </form>
  );
}
