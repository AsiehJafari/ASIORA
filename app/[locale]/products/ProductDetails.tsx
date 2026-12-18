
'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '../../../../i18n/routing';

type ProductColor = 'gold' | 'silver';

type ProductDetailsProps = {
  id: string;
  name: string;
  image: string;
  price: number;
  collection: string;
  stock: Record<ProductColor, number>;
};

export default function ProductDetails({
  id,
  name,
  image,
  price,
  collection,
  stock
}: ProductDetailsProps) {
  const tp = useTranslations('ProductPage');
  const t = useTranslations();
  const locale = useLocale();

  const [color, setColor] = useState<ProductColor>('gold');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const availableStock = stock[color];
  const isAvailable = availableStock > 0;

  const formatPrice = (value: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR'
    }).format(value);

  function addToCart() {
    if (!isAvailable || quantity > availableStock) return;

    try {
      const cart = JSON.parse(
        localStorage.getItem('asiora-cart') || '[]'
      );

      const existingIndex = cart.findIndex(
        (item: {key: string; color: string}) =>
          item.key === id && item.color === color
      );

      if (existingIndex >= 0) {
        const newQuantity =
          cart[existingIndex].quantity + quantity;

        if (newQuantity > availableStock) {
          return;
        }

        cart[existingIndex].quantity = newQuantity;
      } else {
        cart.push({
          key: id,
          title: name,
          price,
          image,
          color,
          quantity
        });
      }

      localStorage.setItem('asiora-cart', JSON.stringify(cart));
      setAdded(true);
    } catch (error) {
      console.error('Could not update cart:', error);
    }
  }

  return (
    <main className="product-detail">
      <div className="product-detail-image">
        <img src={image} alt={name} />
      </div>

      <div className="product-detail-info">
        <p className="eyebrow">
          {t(`CollectionPage.items.${collection}`)}
        </p>

        <h1>{name}</h1>

        <p className="detail-price">
          {formatPrice(price)}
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

        <p className="stock-status" role="status">
          {isAvailable
            ? `${availableStock} ${tp('stockAvailable')}`
            : tp('outOfStock')}
        </p>

        <div className="product-option">
          <h3>{tp('quantity')}</h3>

          <div className="quantity-control">
            <button
              type="button"
              disabled={quantity <= 1}
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              aria-label={tp('decrease')}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              disabled={!isAvailable || quantity >= availableStock}
              onClick={() =>
                setQuantity((current) =>
                  Math.min(availableStock, current + 1)
                )
              }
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
          disabled={!isAvailable || quantity > availableStock}
        >
          {isAvailable ? tp('addToCart') : tp('outOfStock')}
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

        <Link
          href={`/collections/${collection}`}
          className="back-link"
        >
          ← {tp('back')}
        </Link>
      </div>
    </main>
  );
}
