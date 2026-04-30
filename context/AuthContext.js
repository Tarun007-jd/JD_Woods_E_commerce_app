import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import StorageService, { KEYS } from '../services/StorageService';
import OrderService from '../services/OrderService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Guest User',
    email: 'guest@jdwoods.com',
    avatar: null,
    phone: '',
    address: '',
  });
  const [orders, setOrders] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const savedUser = await StorageService.load(KEYS.USER);
      if (savedUser) setUser(savedUser);
      const savedOrders = await OrderService.getOrderHistory();
      setOrders(savedOrders);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (loaded) {
      StorageService.save(KEYS.USER, user);
    }
  }, [user, loaded]);

  const updateProfile = useCallback((updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  }, []);

  const addOrder = useCallback(async (cartItems, shippingInfo, paymentMethod) => {
    const order = await OrderService.createOrder(cartItems, shippingInfo, paymentMethod);
    setOrders(prev => [order, ...prev]);
    return order;
  }, []);

  const refreshOrders = useCallback(async () => {
    const savedOrders = await OrderService.getOrderHistory();
    setOrders(savedOrders);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      orders,
      updateProfile,
      addOrder,
      refreshOrders,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
