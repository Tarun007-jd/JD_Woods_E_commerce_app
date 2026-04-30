import React, { useState, useRef, useEffect } from 'react';
import {
  View, ScrollView, TouchableOpacity, Image, TextInput,
  FlatList, SafeAreaView, StatusBar, Dimensions, Text,
  StyleSheet, Animated, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { categories, trendingItems, partners, inspirationItems, promoBanners } from '../constants/Data';
import { COLORS, SIZES, SHADOWS, GLASS, FONTS } from '../constants/Theme';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import AnimatedButton from '../components/AnimatedButton';
import ProductService from '../services/ProductService';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const { getCartCount } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSearch = () => {
    if (searchText.trim()) {
      navigation.navigate('Category', { searchQuery: searchText.trim() });
    }
  };

  const handleCategoryPress = (category) => {
    navigation.navigate('Category', { category: category.name });
  };

  const handleProductPress = (product) => {
    navigation.navigate('Product', { productId: product.id });
  };

  const handleShopNow = () => {
    navigation.navigate('Category', { category: 'All' });
  };

  const cartCount = getCartCount();

  const renderCategoryItem = ({ item }) => (
    <AnimatedButton
      style={styles.categoryItem}
      onPress={() => handleCategoryPress(item)}
    >
      <LinearGradient
        colors={[COLORS.surfaceLight, COLORS.surface]}
        style={styles.categoryIcon}
      >
        <Icon name={item.icon} size={24} color={COLORS.accent} />
      </LinearGradient>
      <Text style={styles.categoryText}>{item.name}</Text>
    </AnimatedButton>
  );

  const renderPartner = ({ item }) => (
    <AnimatedButton
      style={[styles.partnerItem, { backgroundColor: item.color }]}
      onPress={() => navigation.navigate('Category', { category: 'All' })}
    >
      <Text style={styles.partnerInitials}>{item.initials}</Text>
    </AnimatedButton>
  );

  const renderInspirationItem = (item, index) => {
    const isLarge = index < 2;
    return (
      <AnimatedButton
        key={item.id}
        style={[
          styles.inspirationItem,
          { width: isLarge ? width - 32 : (width - 48) / 2 },
        ]}
        onPress={() => navigation.navigate('Category', { category: 'All' })}
      >
        <Image source={item.image} style={styles.inspirationImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.75)']}
          style={styles.inspirationOverlay}
        >
          <Text style={styles.inspirationTitle}>{item.title}</Text>
          <Text style={styles.inspirationSubtitle}>{item.subtitle}</Text>
          {item.rating && (
            <View style={styles.inspirationRating}>
              <Icon name="star" size={12} color={COLORS.star} />
              <Text style={styles.inspirationRatingText}>{item.rating}</Text>
            </View>
          )}
        </LinearGradient>
      </AnimatedButton>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* ─── HEADER ──────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('ProfileTab')}
          activeOpacity={0.7}
        >
          <Icon name="menu" size={24} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <Text style={styles.logoJD}>JD</Text>
          <Text style={styles.logoWoods}> Woods</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => navigation.navigate('Category', { searchQuery: '' })}
            activeOpacity={0.7}
          >
            <Icon name="search" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => navigation.navigate('CartTab')}
            activeOpacity={0.7}
          >
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount > 9 ? '9+' : cartCount}</Text>
              </View>
            )}
            <Icon name="shopping-cart" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      <Animated.ScrollView
        style={[styles.content, { opacity: fadeAnim }]}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* ─── HERO SECTION ─────────────────── */}
        <LinearGradient
          colors={[COLORS.surfaceLight, COLORS.surface, COLORS.background]}
          style={styles.heroSection}
        >
          <View style={styles.heroContent}>
            <View style={styles.heroText}>
              <Text style={styles.heroLabel}>PREMIUM FURNITURE</Text>
              <Text style={styles.heroTitle}>Comfortable {'\n'}home from {'\n'}your idea</Text>
              <AnimatedButton style={styles.shopButton} onPress={handleShopNow}>
                <LinearGradient
                  colors={[COLORS.accent, COLORS.accentDark]}
                  style={styles.shopButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.shopButtonText}>Shop Now</Text>
                  <Icon name="arrow-forward" size={18} color={COLORS.background} />
                </LinearGradient>
              </AnimatedButton>
            </View>
            <View style={styles.heroImageContainer}>
              <Image
                source={require('../assets/sofa4.png')}
                style={styles.heroImage}
                resizeMode="contain"
              />
            </View>
          </View>
        </LinearGradient>

        {/* ─── SEARCH ──────────────────────── */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Icon name="search" size={20} color={COLORS.textMuted} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search premium furniture..."
              placeholderTextColor={COLORS.textMuted}
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
          </View>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => navigation.navigate('Category', { category: 'All' })}
            activeOpacity={0.7}
          >
            <Icon name="tune" size={20} color={COLORS.accent} />
          </TouchableOpacity>
        </View>

        {/* ─── CATEGORIES ──────────────────── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Category', { category: 'All' })}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            numColumns={4}
            scrollEnabled={false}
          />
        </View>

        {/* ─── TRENDING ────────────────────── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Now 🔥</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Category', { category: 'All', sortBy: 'popular' })}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={trendingItems}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => handleProductPress(item)}
                onWishlistToggle={toggleWishlist}
                isWishlisted={isInWishlist(item.id)}
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.trendingList}
          />
        </View>

        {/* ─── FEATURED ITEMS ─────────────── */}
        <View style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Items</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Category', { category: 'All', sortBy: 'rating' })}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.featuredGrid}>
            <AnimatedButton
              style={styles.featuredItem}
              onPress={() => navigation.navigate('Product', { productId: '1' })}
            >
              <Image source={require('../assets/table1.png')} style={styles.featuredImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.featuredOverlay}
              >
                <Text style={styles.featuredText}>Tables with Bench Cabinet</Text>
                <TouchableOpacity
                  style={styles.favoriteButton}
                  onPress={() => {
                    const product = ProductService.getProductById('1');
                    if (product) toggleWishlist(product);
                  }}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={isInWishlist('1') ? 'favorite' : 'favorite-border'}
                    size={20}
                    color={isInWishlist('1') ? COLORS.heart : '#fff'}
                  />
                </TouchableOpacity>
              </LinearGradient>
            </AnimatedButton>
            <AnimatedButton
              style={styles.featuredItem}
              onPress={() => navigation.navigate('Product', { productId: '4' })}
            >
              <Image source={require('../assets/table2.png')} style={styles.featuredImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.featuredOverlay}
              >
                <Text style={styles.featuredText}>Modern Dining Set</Text>
                <TouchableOpacity
                  style={styles.favoriteButton}
                  onPress={() => {
                    const product = ProductService.getProductById('4');
                    if (product) toggleWishlist(product);
                  }}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={isInWishlist('4') ? 'favorite' : 'favorite-border'}
                    size={20}
                    color={isInWishlist('4') ? COLORS.heart : '#fff'}
                  />
                </TouchableOpacity>
              </LinearGradient>
            </AnimatedButton>
          </View>
        </View>

        {/* ─── PROMO BANNER ────────────────── */}
        <View style={styles.section}>
          <AnimatedButton 
            style={styles.promoBanner}
            onPress={handleShopNow}
          >
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.promoBannerGradient}
            >
              <View>
                <Text style={styles.promoTitle}>Spring Collection 2026</Text>
                <Text style={styles.promoSubtitle}>Up to 40% Off • Free Delivery over $200</Text>
              </View>
              <Icon name="arrow-forward-ios" size={20} color={COLORS.background} />
            </LinearGradient>
          </AnimatedButton>
        </View>

        {/* ─── OFFICIAL PARTNERS ────────────── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Official Partners</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={partners}
            renderItem={renderPartner}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.partnersList}
          />
        </View>

        {/* ─── INSPIRATION ────────────────── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Inspiration & Ideas ✨</Text>
          </View>
          <View style={styles.inspirationGrid}>
            {inspirationItems.map((item, index) => renderInspirationItem(item, index))}
          </View>
        </View>

        <View style={{ height: 20 }} />
      </Animated.ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  // ─── HEADER ──────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  menuButton: {
    padding: 6,
  },
  logoContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoJD: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.accent,
    letterSpacing: 1,
  },
  logoWoods: {
    fontSize: 22,
    fontWeight: '300',
    color: COLORS.text,
    letterSpacing: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    padding: 6,
    marginLeft: 8,
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  cartBadgeText: {
    color: COLORS.background,
    fontSize: 10,
    fontWeight: '800',
  },
  content: {
    flex: 1,
  },

  // ─── HERO ────────────────────────
  heroSection: {
    paddingHorizontal: SIZES.base,
    paddingTop: SIZES.xl,
    paddingBottom: SIZES.xxl,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
    paddingRight: SIZES.base,
  },
  heroLabel: {
    fontSize: SIZES.fontXs,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 3,
    marginBottom: SIZES.sm,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 36,
    marginBottom: SIZES.lg,
    letterSpacing: -0.5,
  },
  shopButton: {
    alignSelf: 'flex-start',
    borderRadius: SIZES.radiusFull,
    overflow: 'hidden',
  },
  shopButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: SIZES.radiusFull,
  },
  shopButtonText: {
    color: COLORS.background,
    fontWeight: '800',
    fontSize: SIZES.fontBase,
    marginRight: 8,
  },
  heroImageContainer: {
    width: 150,
    height: 200,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },

  // ─── SEARCH ──────────────────────
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusFull,
    paddingHorizontal: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    marginRight: SIZES.md,
  },
  searchIcon: {
    marginRight: SIZES.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.fontBase,
    paddingVertical: 13,
    color: COLORS.text,
  },
  filterButton: {
    padding: 13,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusFull,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },

  // ─── SECTIONS ────────────────────
  section: {
    paddingHorizontal: SIZES.base,
    marginBottom: SIZES.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  sectionTitle: {
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.text,
  },
  seeAll: {
    fontSize: SIZES.fontMd,
    color: COLORS.accent,
    fontWeight: '600',
  },

  // ─── CATEGORIES ──────────────────
  categoryItem: {
    flex: 1,
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  categoryText: {
    fontSize: SIZES.fontXs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },

  // ─── TRENDING ────────────────────
  trendingList: {
    paddingRight: SIZES.base,
  },

  // ─── FEATURED ────────────────────
  featuredSection: {
    paddingHorizontal: SIZES.base,
    marginBottom: SIZES.xl,
  },
  featuredGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featuredItem: {
    width: (width - 48) / 2,
    height: 140,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    position: 'relative',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  featuredText: {
    color: '#fff',
    fontSize: SIZES.fontSm,
    fontWeight: '700',
    flex: 1,
  },
  favoriteButton: {
    padding: 4,
  },

  // ─── PROMO BANNER ────────────────
  promoBanner: {
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
  },
  promoBannerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.xl,
    borderRadius: SIZES.radiusMd,
  },
  promoTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '800',
    color: COLORS.background,
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: SIZES.fontSm,
    color: COLORS.background,
    opacity: 0.8,
    fontWeight: '500',
  },

  // ─── PARTNERS ────────────────────
  partnersList: {
    paddingRight: SIZES.base,
  },
  partnerItem: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.base,
    ...SHADOWS.soft,
  },
  partnerInitials: {
    color: '#fff',
    fontSize: SIZES.fontLg,
    fontWeight: '800',
  },

  // ─── INSPIRATION ─────────────────
  inspirationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  inspirationItem: {
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: SIZES.base,
    height: 140,
  },
  inspirationImage: {
    width: '100%',
    height: '100%',
  },
  inspirationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.md,
    paddingTop: SIZES.xxl,
  },
  inspirationTitle: {
    color: '#fff',
    fontSize: SIZES.fontBase,
    fontWeight: '800',
    marginBottom: 2,
  },
  inspirationSubtitle: {
    color: '#fff',
    fontSize: SIZES.fontSm,
    opacity: 0.8,
    fontWeight: '500',
  },
  inspirationRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  inspirationRatingText: {
    color: '#fff',
    fontSize: SIZES.fontSm,
    marginLeft: 4,
    fontWeight: '600',
  },
});

export default HomeScreen;