const request = require('supertest');

const app = require('../src/app');

describe('GET /api/pets', () => {
  it('returns the list of available pets', async () => {
    const res = await request(app).get('/api/pets');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);

    const pet = res.body[0];
    expect(pet).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        price: expect.any(Number),
        imageUrl: expect.any(String),
      })
    );
  });
});

describe('GET /api/pets/:id', () => {
  it('returns a single pet when it exists', async () => {
    const res = await request(app).get('/api/pets/1');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('1');
    expect(res.body).toHaveProperty('name');
    expect(res.body).toHaveProperty('price');
  });

  it('returns 404 when the pet does not exist', async () => {
    const res = await request(app).get('/api/pets/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Pet not found' });
  });
});

describe('GET /api/health', () => {
  it('reports ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
