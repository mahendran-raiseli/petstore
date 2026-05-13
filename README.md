# petstore

A small full-stack petstore application.

- **backend/** — Node.js + Express REST API serving the pet catalog.
- **frontend/** — React (Vite) single-page app that lists pets and lets a user add them to a cart.

## Quick start

Open two terminals.

### 1. Backend

```bash
cd backend
npm install
npm start
```

The API will be available at <http://localhost:4000>.

- `GET /api/pets` — list all pets
- `GET /api/pets/:id` — get a single pet
- `GET /api/health` — health check

Run the tests with:

```bash
npm test
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at <http://localhost:5173> and proxies `/api/*` requests to the backend on port `4000`.

## Features in this iteration

- Pet listing page with picture, name and price for every available pet.
- "Add to cart" action on each pet card.
- Header cart badge showing the live number of items in the cart.
