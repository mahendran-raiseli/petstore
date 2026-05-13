import React, { useEffect, useState } from 'react';

import { fetchPets } from '../api/pets.js';
import PetCard from '../components/PetCard.jsx';

export default function PetListPage() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetchPets()
      .then((data) => {
        if (!cancelled) {
          setPets(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Unable to load pets');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <p className="status-message">Loading pets…</p>;
  }

  if (error) {
    return (
      <p className="status-message status-message--error" role="alert">
        {error}
      </p>
    );
  }

  if (pets.length === 0) {
    return <p className="status-message">No pets are available right now.</p>;
  }

  return (
    <section aria-labelledby="pet-list-heading">
      <h2 id="pet-list-heading" className="section-title">
        Available pets
      </h2>
      <div className="pet-grid">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </section>
  );
}
