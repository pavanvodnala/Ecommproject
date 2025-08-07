import React, { createContext, useContext, useState } from "react";

// 1. Create context
const CartContext = createContext();

// 2. Hook for components to use the context
export const useCart = () => useContext(CartContext);

// 3. CartProvider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add to cart
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      // Check if product already in cart
      const found = prevCart.find(item => item.product.id === product.id);
      if (found) {
        // Update its quantity within available stock
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.product.qty, item.quantity + quantity) }
            : item
        );
      } else {
        // Add new product to cart, not replacing rest
        return [...prevCart, { product, quantity: Math.min(product.qty, quantity) }];
      }
    });
  };

  // Remove an item by product.id
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  // Calculate total
  const cartTotal = cart.reduce(
    (total, item) => total + item.product.cost * item.quantity,
    0
  );

  // Optionally: clear cart (for future use)
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        cartTotal,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
