# petstore-backend

Express REST API powering the petstore frontend.

## Endpoints

| Method | Path             | Description                |
| ------ | ---------------- | -------------------------- |
| GET    | `/api/health`    | Health check               |
| GET    | `/api/pets`      | List all pets in the store |
| GET    | `/api/pets/:id`  | Get a single pet by id     |

Each pet has the shape:

```json
{
  "id": "1",
  "name": "Buddy",
  "species": "Dog",
  "breed": "Golden Retriever",
  "price": 499.99,
  "imageUrl": "https://...",
  "description": "Friendly and energetic puppy.",
  "available": true
}
```

## Scripts

- `npm start` — start the server on port `4000` (override with `PORT`).
- `npm run dev` — start with `node --watch` for auto-reload.
- `npm test` — run unit tests with Jest + supertest.
