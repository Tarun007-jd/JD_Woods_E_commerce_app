import React, { useState, useMemo } from 'react';
import {
  StyleSheet, Text, View, FlatList, TouchableOpacity,
  SafeAreaView, StatusBar, Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, GLASS } from '../constants/Theme';
import { useWishlist } from '../context/WishlistContext';
import ProductService from '../services/ProductService';
import ProductCard from '../components/ProductCard';
import AnimatedButton from '../components/AnimatedButton';

const SORT_OPTIONS = [
  { id: 'popular', label: 'Popular', icon: 'trending-up' },
  { id: 'rating', label: 'Top Rated', icon: 'star' },
  { id: 'price_low', label: 'Price ↑', icon: 'arrow-upward' },
  { id: 'price_high', label: 'Price ↓', icon: 'arrow-downward' },
];

const CategoryScreen = ({ navigation, route }) => {
  const { category = 'All', searchQuery = '', sortBy: initialSort = 'popular' } = route?.params || {};
  const [sortBy, setSortBy] = useState(initialSort);
  const [searchText, setSearchText] = useState(searchQuery);
  const { toggleWishlist, isInWishlist } = useWishlist();

  const products = useMemo(() => {
    if (searchText.trim()) {
      let results = ProductService.searchProducts(searchText);
      if (sortBy) {
        results = ProductService.filterProducts({ sortBy });
        if (searchText.trim()) {
          const q = searchText.toLowerCase().trim();
          results = results.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
          );
        }
      }
      return results;
    }
    return ProductService.filterProducts({
      category: category === 'All' ? undefined : category,
      sortBy,
    });
  }, [category, searchText, sortBy]);

  const screenTitle = searchText.trim()
    ? `Results for "${searchText}"`
    : category === 'All'
      ? 'All Products'
      : category;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Icon name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{screenTitle}</Text>
        <Text style={styles.countText}>{products.length}</Text>
      </View>

      {/* Sort Bar */}
      <View style={styles.sortBar}>
        {SORT_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.sortChip,
              sortBy === option.id && styles.sortChipActive,
            ]}
            onPress={() => setSortBy(option.id)}
            activeOpacity={0.7}
          >
            <Icon
              name={option.icon}
              size={14}
              color={sortBy === option.id ? COLORS.background : COLORS.textSecondary}
            />
            <Text style={[
              styles.sortChipText,
              sortBy === option.id && styles.sortChipTextActive,
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Product Grid */}
      {products.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Icon name="search-off" size={64} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No Products Found</Text>
          <Text style={styles.emptySubtitle}>Try adjusting your search or filters</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              compact
              onPress={() => navigation.navigate('Product', { productId: item.id })}
              onWishlistToggle={toggleWishlist}
              isWishlisted={isInWishlist(item.id)}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  headerTitle: {
    flex: 1,
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.text,
    marginLeft: SIZES.md,
  },
  countText: {
    fontSize: SIZES.fontMd,
    color: COLORS.accent,
    fontWeight: '700',
    backgroundColor: COLORS.accentGlow,
    paddingHorizontal: SIZES.sm,
    paddingVertical: 2,
    borderRadius: SIZES.radiusSm,
    overflow: 'hidden',
  },

  // Sort
  sortBar: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.md,
    gap: SIZES.sm,
  },
  sortChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.sm,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.glass,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  sortChipActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  sortChipText: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  sortChipTextActive: {
    color: COLORS.background,
  },

  // Grid
  grid: {
    paddingHorizontal: SIZES.sm,
    paddingBottom: SIZES.xxl,
  },

  // Empty
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.xxl,
  },
  emptyTitle: {
    fontSize: SIZES.fontXl,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SIZES.base,
  },
  emptySubtitle: {
    fontSize: SIZES.fontMd,
    color: COLORS.textMuted,
    marginTop: SIZES.sm,
  },
});

export default CategoryScreen;
