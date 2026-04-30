import StorageService, { KEYS } from './StorageService';
import CartService from './CartService';

class OrderService {
  async createOrder(cartItems, shippingInfo, paymentMethod) {
    const pricing = CartService.calculateTotal(cartItems);
    const order = {
      id: CartService.generateOrderId(),
      items: cartItems.map(item => ({
        ...item,
        image: undefined, // Don't persist image references
      })),
      shipping: shippingInfo,
      paymentMethod,
      pricing,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: this.getEstimatedDelivery(),
    };

    const orders = await this.getOrderHistory();
    orders.unshift(order);
    await StorageService.save(KEYS.ORDERS, orders);
    return order;
  }

  async getOrderHistory() {
    const orders = await StorageService.load(KEYS.ORDERS);
    return orders || [];
  }

  async getOrderById(orderId) {
    const orders = await this.getOrderHistory();
    return orders.find(o => o.id === orderId) || null;
  }

  getEstimatedDelivery() {
    const date = new Date();
    date.setDate(date.getDate() + 5 + Math.floor(Math.random() * 3));
    return date.toISOString().split('T')[0];
  }

  getStatusColor(status) {
    const map = {
      confirmed: '#C9A84C',
      processing: '#64B5F6',
      shipped: '#FFB74D',
      delivered: '#4CAF50',
      cancelled: '#FF6B6B',
    };
    return map[status] || '#A0A0B0';
  }
}

export default new OrderService();
