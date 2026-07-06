import React, { createContext, useState, useContext, useCallback } from 'react';
import { getCart as fetchCart } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

// Provides cart state and a refresh function accessible across the app
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const { userInfo } = useAuth();

  // Refresh cart from the backend
  const refreshCart = useCallback(async () => {
    if (!userInfo) return;
    try {
      const data = await fetchCart();
      setCart(data);
    } catch (error) {
      console.error('Failed to fetch cart', error);
    }
  }, [userInfo]);

  const cartCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, setCart, refreshCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
