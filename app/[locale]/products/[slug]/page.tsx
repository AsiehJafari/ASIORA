
'use client';

import {useState} from 'react';
import {useParams} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '../../../../i18n/routing';

const products = {
  classicNecklace: {
    price: 89,
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1000',
    category: 'necklaces'
  },
  elegantBracelet: {
    price: 39,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1000',
    category: 'bracelets'
  },
  classicEarrings: {
    price: 49,
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1000',
    category: 'earrings'
  },
  timelessJewelry: {
    price: 69,
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1000',
    category: 'collection'
  }
};

type ProductKey = keyof typeof products;

export default function ProductPage() {
  const params = useParams<{slug: string}>();
  const slug = params.slug;

  const t = useTranslations();
  const tp = useTranslations('ProductPage');
  const locale = useLocale();

  const [color, setColor] = useState<'gold' | 'silver'>('gold');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products[slug as ProductKey];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(price);

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>{tp('notFound')}</h1>
        <Link href="/">{tp('back')}</Link>
      </main>
    );
  }

  const title = t(`Products.items.${slug}`);

  function addToCart() {
    const cart = JSON.parse(
      localStorage.getItem('asiora-cart') || '[]'
    );

    const existingIndex = cart.findIndex(
      (item: {key: string; color: string}) =>
        item.key === slug && item.color === color
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        key: slug,
        title,
        price: product.price,
        image: product.image,
        color,
        quantity
      });
    }

    localStorage.setItem('asiora-cart', JSON.stringify(cart));
    setAdded(true);
  }

  return (
    <main className="product-detail">
      <div className="product-detail-image">
        <img src={product.image} alt={title} />
      </div>

      <div className="product-detail-info">
        <p className="eyebrow">
          {t(`Categories.${product.category}`)}
        </p>

        <h1>{title}</h1>

        <p className="detail-price">
          {formatPrice(product.price)}
        </p>

        <p className="detail-description">
          {tp('description')}
        </p>

        <div className="product-option">
          <h3>{tp('color')}</h3>

          <div className="color-options">
            <button
              type="button"
              className={color === 'gold' ? 'selected' : ''}
              onClick={() => {
                setColor('gold');
                setAdded(false);
              }}
            >
              {tp('gold')}
            </button>

            <button
              type="button"
              className={color === 'silver' ? 'selected' : ''}
              onClick={() => {
                setColor('silver');
                setAdded(false);
              }}
            >
              {tp('silver')}
            </button>
          </div>
        </div>

        <div className="product-option">
          <h3>{tp('quantity')}</h3>

          <div className="quantity-control">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              aria-label={tp('decrease')}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              aria-label={tp('increase')}
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          className="gold-button add-to-cart"
          onClick={addToCart}
        >
          {tp('addToCart')}
        </button>

        {added && (
          <p className="cart-success" role="status">
            {tp('added')}
          </p>
        )}

        <div className="product-benefits">
          <p>✓ {tp('material')}: {tp('materialValue')}</p>
          <p>✓ {tp('shipping')}</p>
          <p>✓ {tp('returns')}</p>
        </div>

        <Link href="/" className="back-link">
          ← {tp('back')}
        </Link>
      </div>
    </main>
  );
}
