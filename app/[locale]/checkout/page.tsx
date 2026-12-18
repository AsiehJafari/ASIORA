
import { getTranslations } from 'next-intl/server';
import CheckoutForm from './CheckoutForm';
const validLocales = ['de', 'fa', 'en'] as const;
type Locale = (typeof validLocales)[number];

export default async function CheckoutPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;

  const locale: Locale = validLocales.includes(
    requestedLocale as Locale
  )
    ? (requestedLocale as Locale)
    : 'de';

  const t = await getTranslations({
    locale,
    namespace: 'CheckoutPage'
  });

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <p className="checkout-eyebrow">ASIORA — LUXURY JEWELRY</p>
        <h1>{t('title')}</h1>
        <p className="checkout-intro">{t('intro')}</p>
        <CheckoutForm locale={locale} />
      </div>
    </main>
  );
}
