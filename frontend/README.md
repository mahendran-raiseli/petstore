# petstore-frontend

React + Vite single-page app for the petstore.

## Scripts

- `npm run dev` — start the Vite dev server on <http://localhost:5173>.
- `npm run build` — build the production bundle into `dist/`.
- `npm run preview` — preview the production build locally.

The dev server proxies `/api/*` to the backend on `http://localhost:4000`, so start the backend first (`cd backend && npm start`).

## Structure

```
src/
├── api/           # API helpers (fetch wrappers)
├── components/    # Presentational components (PetCard, CartBadge, ...)
├── context/       # React contexts (CartContext)
├── pages/         # Page-level components (PetListPage)
├── App.jsx        # Top-level layout
├── main.jsx       # Entry point
└── styles.css     # Global styles
```
