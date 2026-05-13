// In-memory pet catalog. In a real app this would live in a database.
const pets = [
  {
    id: '1',
    name: 'Buddy',
    species: 'Dog',
    breed: 'Golden Retriever',
    price: 499.99,
    imageUrl:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
    description: 'Friendly and energetic Golden Retriever puppy.',
    available: true,
  },
  {
    id: '2',
    name: 'Whiskers',
    species: 'Cat',
    breed: 'Tabby',
    price: 199.0,
    imageUrl:
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=600&q=80',
    description: 'Curious tabby kitten that loves to play.',
    available: true,
  },
  {
    id: '3',
    name: 'Coco',
    species: 'Rabbit',
    breed: 'Holland Lop',
    price: 89.5,
    imageUrl:
      'https://images.unsplash.com/photo-1535241749838-299277b6305f?auto=format&fit=crop&w=600&q=80',
    description: 'Adorable lop-eared rabbit, fully vaccinated.',
    available: true,
  },
  {
    id: '4',
    name: 'Bubbles',
    species: 'Fish',
    breed: 'Goldfish',
    price: 12.99,
    imageUrl:
      'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=600&q=80',
    description: 'Classic goldfish, easy to care for.',
    available: true,
  },
  {
    id: '5',
    name: 'Kiwi',
    species: 'Bird',
    breed: 'Parakeet',
    price: 45.0,
    imageUrl:
      'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=600&q=80',
    description: 'Colourful, talkative parakeet.',
    available: true,
  },
  {
    id: '6',
    name: 'Rex',
    species: 'Dog',
    breed: 'Beagle',
    price: 399.0,
    imageUrl:
      'https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=600&q=80',
    description: 'Playful beagle, great with kids.',
    available: true,
  },
];

function listPets() {
  return pets.filter((p) => p.available);
}

function getPetById(id) {
  return pets.find((p) => p.id === String(id));
}

module.exports = { listPets, getPetById, _pets: pets };
