import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  CART: '@jdwoods_cart',
  WISHLIST: '@jdwoods_wishlist',
  ORDERS: '@jdwoods_orders',
  USER: '@jdwoods_user',
};

class StorageService {
  async save(key, data) {
    try {
      const jsonValue = JSON.stringify(data);
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    } catch (e) {
      console.error('StorageService.save error:', e);
      return false;
    }
  }

  async load(key) {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error('StorageService.load error:', e);
      return null;
    }
  }

  async remove(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('StorageService.remove error:', e);
      return false;
    }
  }

  async clear() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (e) {
      console.error('StorageService.clear error:', e);
      return false;
    }
  }
}

export { KEYS };
export default new StorageService();
