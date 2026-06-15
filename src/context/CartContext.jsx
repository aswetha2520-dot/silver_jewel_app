import React, { createContext, useState, useEffect } from 'react';

import productsData from '../data/products.json';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    // Retrieve from localStorage on initial load
    const savedCart = localStorage.getItem('cart_v2'); // Changed key to bypass old empty state
    return savedCart ? JSON.parse(savedCart) : [
      { ...productsData[0], quantity: 1 },
      { ...productsData[5], quantity: 2 },
      { ...productsData[10], quantity: 1 }
    ];
  });

  // Calculate total items
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('cart_v2', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  };
  
  const updateQuantity = (id, amount) => {
    setCart((prevCart) => prevCart.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + amount) };
      }
      return item;
    }));
  };

  return (
    <CartContext.Provider value={{ cart, cartCount, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};
