import React from 'react';

import { useCart } from '../context/CartContext.jsx';

export default function CartBadge() {
  const { itemCount, subtotal } = useCart();

  return (
    <div className="cart-badge" aria-label={`Cart with ${itemCount} item${itemCount === 1 ? '' : 's'}`}>
      <span className="cart-badge__icon" aria-hidden="true">🛒</span>
      <span className="cart-badge__count" data-testid="cart-count">{itemCount}</span>
      {itemCount > 0 && (
        <span className="cart-badge__subtotal">${subtotal.toFixed(2)}</span>
      )}
    </div>
  );
}
