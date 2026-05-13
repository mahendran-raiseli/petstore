import React from 'react';

import CartBadge from './components/CartBadge.jsx';
import PetListPage from './pages/PetListPage.jsx';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🐾 Petstore</h1>
        <CartBadge />
      </header>
      <main className="app-main">
        <PetListPage />
      </main>
      <footer className="app-footer">
        <small>© Petstore demo</small>
      </footer>
    </div>
  );
}
