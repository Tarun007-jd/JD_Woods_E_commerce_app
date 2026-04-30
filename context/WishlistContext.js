import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import StorageService, { KEYS } from '../services/StorageService';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await StorageService.load(KEYS.WISHLIST);
      if (saved) setWishlistItems(saved);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (loaded) {
      StorageService.save(KEYS.WISHLIST, wishlistItems);
    }
  }, [wishlistItems, loaded]);

  const toggleWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        rating: product.rating,
        category: product.category,
      }];
    });
  }, []);

  const isInWishlist = useCallback((productId) => {
    return wishlistItems.some(item => item.id === productId);
  }, [wishlistItems]);

  const getWishlistCount = useCallback(() => {
    return wishlistItems.length;
  }, [wishlistItems]);

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      toggleWishlist,
      isInWishlist,
      getWishlistCount,
    }}>
      {children}
    </WishlistContext.Provider>
  );
};
