class CartService {
  calculateSubtotal(cartItems) {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  calculateTax(subtotal, rate = 0.08) {
    return Math.round(subtotal * rate * 100) / 100;
  }

  calculateShipping(subtotal) {
    if (subtotal >= 200) return 0; // Free shipping over $200
    if (subtotal >= 100) return 9.99;
    return 14.99;
  }

  calculateDiscount(subtotal, cartItems) {
    // 10% off if 3+ items
    if (cartItems.length >= 3) {
      return Math.round(subtotal * 0.10 * 100) / 100;
    }
    return 0;
  }

  calculateTotal(cartItems) {
    const subtotal = this.calculateSubtotal(cartItems);
    const tax = this.calculateTax(subtotal);
    const shipping = this.calculateShipping(subtotal);
    const discount = this.calculateDiscount(subtotal, cartItems);
    const total = Math.round((subtotal + tax + shipping - discount) * 100) / 100;

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      tax,
      shipping,
      discount,
      total,
      freeShipping: subtotal >= 200,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    };
  }

  generateOrderId() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `JDW-${timestamp}-${random}`;
  }

  validateCartItem(item) {
    return (
      item &&
      item.id &&
      item.name &&
      item.price > 0 &&
      item.quantity > 0
    );
  }
}

export default new CartService();
