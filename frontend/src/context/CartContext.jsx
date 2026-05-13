import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // items: { [petId]: { pet, quantity } }
  const [items, setItems] = useState({});

  const addToCart = useCallback((pet) => {
    setItems((prev) => {
      const existing = prev[pet.id];
      const quantity = existing ? existing.quantity + 1 : 1;
      return {
        ...prev,
        [pet.id]: { pet, quantity },
      };
    });
  }, []);

  const removeFromCart = useCallback((petId) => {
    setItems((prev) => {
      const next = { ...prev };
      delete next[petId];
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setItems({}), []);

  const value = useMemo(() => {
    const entries = Object.values(items);
    const itemCount = entries.reduce((sum, e) => sum + e.quantity, 0);
    const subtotal = entries.reduce((sum, e) => sum + e.quantity * e.pet.price, 0);
    return {
      items: entries,
      itemCount,
      subtotal,
      addToCart,
      removeFromCart,
      clearCart,
    };
  }, [items, addToCart, removeFromCart, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
