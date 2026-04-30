import { allProducts, categories } from '../constants/Data';

class ProductService {
  getAllProducts() {
    return allProducts;
  }

  getProductById(id) {
    return allProducts.find(p => p.id === id) || null;
  }

  getProductsByCategory(categoryName) {
    return allProducts.filter(
      p => p.category.toLowerCase() === categoryName.toLowerCase()
    );
  }

  searchProducts(query) {
    if (!query || query.trim().length === 0) return allProducts;
    const q = query.toLowerCase().trim();
    return allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.materials.some(m => m.toLowerCase().includes(q))
    );
  }

  filterProducts({ category, priceRange, minRating, material, sortBy } = {}) {
    let results = [...allProducts];

    if (category && category !== 'All') {
      results = results.filter(
        p => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (priceRange) {
      const [min, max] = priceRange;
      results = results.filter(p => p.price >= min && p.price <= max);
    }

    if (minRating) {
      results = results.filter(p => p.rating >= minRating);
    }

    if (material) {
      results = results.filter(p =>
        p.materials.some(m => m.toLowerCase() === material.toLowerCase())
      );
    }

    if (sortBy) {
      switch (sortBy) {
        case 'price_low':
          results.sort((a, b) => a.price - b.price);
          break;
        case 'price_high':
          results.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          results.sort((a, b) => b.rating - a.rating);
          break;
        case 'popular':
          results.sort((a, b) => b.reviewCount - a.reviewCount);
          break;
        default:
          break;
      }
    }

    return results;
  }

  getSimilarProducts(productId, limit = 6) {
    const product = this.getProductById(productId);
    if (!product) return [];

    return allProducts
      .filter(p => p.id !== productId && p.category === product.category)
      .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
      .slice(0, limit);
  }

  getCategories() {
    return categories;
  }

  getFeaturedProducts(limit = 4) {
    return [...allProducts]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }
}

export default new ProductService();
