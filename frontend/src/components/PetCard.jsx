import React from 'react';

import { useCart } from '../context/CartContext.jsx';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export default function PetCard({ pet }) {
  const { addToCart } = useCart();

  return (
    <article className="pet-card" aria-labelledby={`pet-${pet.id}-name`}>
      <div className="pet-card__image-wrapper">
        <img
          className="pet-card__image"
          src={pet.imageUrl}
          alt={`${pet.name} the ${pet.breed || pet.species}`}
          loading="lazy"
        />
      </div>
      <div className="pet-card__body">
        <h2 id={`pet-${pet.id}-name`} className="pet-card__name">
          {pet.name}
        </h2>
        {pet.breed && <p className="pet-card__breed">{pet.breed}</p>}
        <p className="pet-card__price">{formatPrice(pet.price)}</p>
        <button
          type="button"
          className="pet-card__add-btn"
          onClick={() => addToCart(pet)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
