'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

type ProductDetailsProps = {
  id: string;
  name: string;
  image: string;
  price: number;
  collection: string;
  stock: {
    gold: number;
    silver: number;
  };
};

export default function ProductDetails({
  id,
  name,
  image,
  price,
  collection,
  stock,
}: ProductDetailsProps) {
  const t = useTranslations('ProductPage');
  const tc = useTranslations('CollectionPage');
  const locale = useLocale();

  const [color, setColor] = useState<'gold' | 'silver'>('gold');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const availableStock = stock[color];

  const formattedPrice = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(price);

  async function addToCart() {
    if (availableStock < 1 || quantity > availableStock) return;

    try {
      setAdded(false);

      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          productId: id,
          color,
          quantity
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(result.message || 'Could not add product to cart.');
        return;
      }

      setAdded(true);
      window.dispatchEvent(new Event('asiora-cart-updated'));
    } catch (error) {
      console.error('Add to cart error:', error);
      alert('Could not connect to the cart. Please try again.');
    }
  }

  return (
    <main className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-detail-image">
          <img src={image} alt={name} />
        </div>

        <div className="product-detail-info">
          <p className="product-detail-category">
            {tc(`items.${collection}`)}
          </p>

          <h1>{name}</h1>

          <p className="product-detail-price">{formattedPrice}</p>

          <div className="product-detail-description">
            {t('description')}
          </div>

          <div className="product-detail-option">
            <h3>{t('color')}</h3>

            <div className="product-color-options">
              <button
                type="button"
                onClick={() => {
                  setColor('gold');
                  setQuantity(1);
                  setAdded(false);
                }}
                className={color === 'gold' ? 'selected' : ''}
              >
                {t('gold')}
              </button>

              <button
                type="button"
                onClick={() => {
                  setColor('silver');
                  setQuantity(1);
                  setAdded(false);
                }}
                className={color === 'silver' ? 'selected' : ''}
              >
                {t('silver')}
              </button>
            </div>
          </div>

          <p className="product-stock">
            {availableStock > 0
              ? `${availableStock} — ${t('stockAvailable')}`
              : t('outOfStock')}
          </p>

          <div className="product-quantity">
            <span>{t('quantity')}</span>

            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() =>
                setQuantity((q) => Math.min(availableStock, q + 1))
              }
              disabled={quantity >= availableStock}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="product-add-to-cart"
            onClick={addToCart}
            disabled={availableStock < 1 || quantity > availableStock}
          >
            {added ? t('added') : t('addToCart')}
          </button>

          <div className="product-detail-benefits">
            <p>{t('material')}: {t('materialValue')}</p>
            <p>{t('shipping')}</p>
            <p>{t('returns')}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
