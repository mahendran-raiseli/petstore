const express = require('express');

const { listPets, getPetById } = require('../data/pets');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(listPets());
});

router.get('/:id', (req, res) => {
  const pet = getPetById(req.params.id);
  if (!pet) {
    return res.status(404).json({ error: 'Pet not found' });
  }
  return res.json(pet);
});

module.exports = router;
