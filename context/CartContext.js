import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import StorageService, { KEYS } from '../services/StorageService';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load cart from storage on mount
  useEffect(() => {
    (async () => {
      const saved = await StorageService.load(KEYS.CART);
      if (saved) setCartItems(saved);
      setLoaded(true);
    })();
  }, []);

  // Persist cart on change
  useEffect(() => {
    if (loaded) {
      StorageService.save(KEYS.CART, cartItems);
    }
  }, [cartItems, loaded]);

  const addToCart = useCallback((product, quantity = 1, selectedColor, selectedSize, selectedMaterial) => {
    setCartItems(prev => {
      // Check if same product with same options exists
      const existingIndex = prev.findIndex(
        item => item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize &&
          item.selectedMaterial === selectedMaterial
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
        selectedColor: selectedColor || product.colors?.[0]?.color,
        selectedSize: selectedSize || product.sizes?.[0],
        selectedMaterial: selectedMaterial || product.materials?.[0],
      }];
    });
  }, []);

  const removeFromCart = useCallback((itemId, selectedColor, selectedSize, selectedMaterial) => {
    setCartItems(prev => prev.filter(item => 
      !(item.id === itemId && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize && 
        item.selectedMaterial === selectedMaterial)
    ));
  }, []);

  const updateQuantity = useCallback((itemId, newQuantity, selectedColor, selectedSize, selectedMaterial) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId, selectedColor, selectedSize, selectedMaterial);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        (item.id === itemId && 
         item.selectedColor === selectedColor && 
         item.selectedSize === selectedSize && 
         item.selectedMaterial === selectedMaterial)
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const getCartCount = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const getCartTotal = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartItems]);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartCount,
      getCartTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
};
