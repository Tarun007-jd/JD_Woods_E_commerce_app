import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  Image, FlatList, SafeAreaView, StatusBar, Dimensions,
  Share, Animated, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, GLASS, FONTS } from '../constants/Theme';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductService from '../services/ProductService';
import RatingStars from '../components/RatingStars';
import QuantitySelector from '../components/QuantitySelector';
import AnimatedButton from '../components/AnimatedButton';
import ProductCard from '../components/ProductCard';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');

const ProductScreen = ({ navigation, route }) => {
  const { productId } = route?.params || { productId: '1' };
  const product = ProductService.getProductById(productId);
  const relatedProducts = ProductService.getSimilarProducts(productId);

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.color || '#C9A84C');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [selectedMaterial, setSelectedMaterial] = useState(product?.materials?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showMaterialDropdown, setShowMaterialDropdown] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const { addToCart, getCartCount } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const heartScale = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const liked = isInWishlist(productId);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: COLORS.text, textAlign: 'center', marginTop: 100 }}>Product not found</Text>
      </SafeAreaView>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const productImages = [product.image, product.image, product.image];

  const handleWishlistToggle = () => {
    // Bounce animation
    Animated.sequence([
      Animated.timing(heartScale, { toValue: 1.4, duration: 150, useNativeDriver: true }),
      Animated.spring(heartScale, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
    toggleWishlist(product);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize, selectedMaterial);
    Toast.show({
      type: 'success',
      text1: 'Added to Cart! 🛒',
      text2: `${product.name} × ${quantity}`,
      position: 'top',
      visibilityTime: 2000,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize, selectedMaterial);
    navigation.navigate('CartTab');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this amazing ${product.name} for $${product.price} at JD Woods!`,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  // Rating breakdown
  const ratingBreakdown = [
    { stars: 5, percentage: 0.7, count: Math.round(product.reviewCount * 0.7) },
    { stars: 4, percentage: 0.2, count: Math.round(product.reviewCount * 0.2) },
    { stars: 3, percentage: 0.05, count: Math.round(product.reviewCount * 0.05) },
    { stars: 2, percentage: 0.03, count: Math.round(product.reviewCount * 0.03) },
    { stars: 1, percentage: 0.02, count: Math.round(product.reviewCount * 0.02) },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* ─── HEADER ──────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={handleShare}
          activeOpacity={0.7}
        >
          <Icon name="share" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <Animated.ScrollView style={[styles.contentScroll, { opacity: fadeAnim }]} showsVerticalScrollIndicator={false}>
        {/* ─── IMAGE CAROUSEL ──────────── */}
        <View style={styles.imageCarousel}>
          <FlatList
            data={productImages}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / width);
              setCurrentImageIndex(index);
            }}
            renderItem={({ item }) => (
              <View style={styles.carouselImageContainer}>
                <Image source={item} style={styles.carouselImage} resizeMode="contain" />
              </View>
            )}
            keyExtractor={(_, index) => index.toString()}
          />
          {discount > 0 && (
            <View style={styles.discountTag}>
              <Text style={styles.discountTagText}>-{discount}%</Text>
            </View>
          )}
          <View style={styles.imageIndicators}>
            {productImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentImageIndex && styles.indicatorActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* ─── PRODUCT INFO ────────────── */}
        <View style={styles.productInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.productName}>{product.name}</Text>
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
              <TouchableOpacity onPress={handleWishlistToggle} activeOpacity={0.7}>
                <Icon
                  name={liked ? 'favorite' : 'favorite-border'}
                  size={28}
                  color={liked ? COLORS.heart : COLORS.textMuted}
                />
              </TouchableOpacity>
            </Animated.View>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.productPrice}>${product.price}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice}</Text>
            )}
            {discount > 0 && (
              <View style={styles.saveBadge}>
                <Text style={styles.saveText}>Save ${product.originalPrice - product.price}</Text>
              </View>
            )}
          </View>

          <View style={styles.ratingContainer}>
            <RatingStars rating={product.rating} size={16} />
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewText}>({product.reviewCount} reviews)</Text>
          </View>
        </View>

        {/* ─── COLOR SELECTION ─────────── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Color</Text>
          <View style={styles.colorsList}>
            {product.colors.map((c) => (
              <TouchableOpacity
                key={c.name}
                style={[
                  styles.colorOption,
                  { backgroundColor: c.color },
                  selectedColor === c.color && styles.selectedColorOption,
                ]}
                onPress={() => setSelectedColor(c.color)}
                activeOpacity={0.7}
              >
                {selectedColor === c.color && (
                  <Icon name="check" size={16} color={c.color === '#000000' || c.color === '#1C1C1C' ? '#fff' : '#000'} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ─── SIZE SELECTION ──────────── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Size</Text>
          <View style={styles.sizeContainer}>
            {product.sizes.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.sizeOption,
                  selectedSize === size && styles.selectedSizeOption,
                ]}
                onPress={() => setSelectedSize(size)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.sizeText,
                  selectedSize === size && styles.selectedSizeText,
                ]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ─── MATERIAL SELECTION ──────── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Material</Text>
          <TouchableOpacity
            style={styles.materialDropdown}
            onPress={() => setShowMaterialDropdown(!showMaterialDropdown)}
            activeOpacity={0.7}
          >
            <Text style={styles.materialText}>{selectedMaterial}</Text>
            <Icon
              name={showMaterialDropdown ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
              size={24}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
          {showMaterialDropdown && (
            <View style={styles.materialOptions}>
              {product.materials.map((material) => (
                <TouchableOpacity
                  key={material}
                  style={styles.materialOption}
                  onPress={() => {
                    setSelectedMaterial(material);
                    setShowMaterialDropdown(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.materialOptionText,
                    selectedMaterial === material && styles.selectedMaterialText,
                  ]}>
                    {material}
                  </Text>
                  {selectedMaterial === material && (
                    <Icon name="check" size={18} color={COLORS.accent} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* ─── QUANTITY ────────────────── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quantity</Text>
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => setQuantity(q => q + 1)}
            onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
          />
        </View>

        {/* ─── DESCRIPTION ─────────────── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text
            style={styles.descriptionText}
            numberOfLines={showFullDescription ? undefined : 3}
          >
            {product.description}
          </Text>
          <TouchableOpacity onPress={() => setShowFullDescription(!showFullDescription)}>
            <Text style={styles.readMore}>
              {showFullDescription ? 'Read Less' : 'Read More'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* ─── REVIEWS ─────────────────── */}
        <View style={styles.sectionContainer}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            <Text style={styles.seeAll}>See all</Text>
          </View>
          <View style={styles.overallRating}>
            <Text style={styles.ratingNumber}>{product.rating}</Text>
            <View style={styles.ratingDetails}>
              <RatingStars rating={product.rating} size={18} />
              <Text style={styles.reviewCountText}>{product.reviewCount} ratings</Text>
            </View>
          </View>
          <View style={styles.ratingBars}>
            {ratingBreakdown.map((item) => (
              <View key={item.stars} style={styles.ratingBarRow}>
                <Text style={styles.starNumber}>{item.stars}</Text>
                <Icon name="star" size={12} color={COLORS.star} />
                <View style={styles.ratingBarContainer}>
                  <LinearGradient
                    colors={[COLORS.accent, COLORS.accentDark]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.ratingBar, { width: `${item.percentage * 100}%` }]}
                  />
                </View>
                <Text style={styles.ratingCount}>{item.count}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ─── SHARE ───────────────────── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Share</Text>
          <View style={styles.shareContainer}>
            {[
              { icon: 'share', color: COLORS.accent, label: 'Share' },
              { icon: 'content-copy', color: COLORS.info, label: 'Copy' },
              { icon: 'mail-outline', color: COLORS.success, label: 'Email' },
            ].map((item) => (
              <TouchableOpacity
                key={item.icon}
                style={styles.shareButton}
                onPress={handleShare}
                activeOpacity={0.7}
              >
                <Icon name={item.icon} size={22} color={item.color} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ─── RELATED ITEMS ───────────── */}
        {relatedProducts.length > 0 && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>You May Also Like</Text>
            <FlatList
              data={relatedProducts}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  onPress={() => navigation.push('Product', { productId: item.id })}
                  onWishlistToggle={toggleWishlist}
                  isWishlisted={isInWishlist(item.id)}
                />
              )}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingRight: SIZES.base }}
            />
          </View>
        )}

        <View style={{ height: 110 }} />
      </Animated.ScrollView>

      {/* ─── BOTTOM BAR ────────────────── */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceSection}>
          <Text style={styles.bottomPriceLabel}>Total</Text>
          <Text style={styles.bottomPrice}>${(product.price * quantity).toFixed(2)}</Text>
        </View>
        <AnimatedButton style={styles.addToCartButton} onPress={handleAddToCart}>
          <View style={styles.addToCartInner}>
            <Icon name="add-shopping-cart" size={20} color={COLORS.text} />
          </View>
        </AnimatedButton>
        <AnimatedButton style={styles.buyButton} onPress={handleBuyNow}>
          <LinearGradient
            colors={[COLORS.accent, COLORS.accentDark]}
            style={styles.buyButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buyButtonText}>Buy Now</Text>
          </LinearGradient>
        </AnimatedButton>
      </View>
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
  headerButton: {
    padding: 6,
    width: 40,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
  },
  contentScroll: {
    flex: 1,
  },

  // Image Carousel
  imageCarousel: {
    height: 300,
    position: 'relative',
    backgroundColor: COLORS.surface,
  },
  carouselImageContainer: {
    width: width,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  carouselImage: {
    width: width * 0.7,
    height: 260,
  },
  discountTag: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radiusSm,
  },
  discountTagText: {
    color: COLORS.background,
    fontSize: SIZES.fontSm,
    fontWeight: '800',
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.textMuted,
    marginHorizontal: 4,
  },
  indicatorActive: {
    width: 24,
    backgroundColor: COLORS.accent,
  },

  // Product Info
  productInfo: {
    padding: SIZES.base,
    paddingBottom: SIZES.sm,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.sm,
  },
  productName: {
    fontSize: SIZES.fontXxl,
    fontWeight: '800',
    color: COLORS.text,
    flex: 1,
    marginRight: SIZES.base,
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  productPrice: {
    fontSize: SIZES.fontHero,
    fontWeight: '800',
    color: COLORS.accent,
  },
  originalPrice: {
    fontSize: SIZES.fontBase,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
    marginLeft: SIZES.md,
  },
  saveBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: SIZES.radiusSm,
    marginLeft: SIZES.md,
  },
  saveText: {
    color: COLORS.success,
    fontSize: SIZES.fontSm,
    fontWeight: '700',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: SIZES.fontBase,
    color: COLORS.accentLight,
    marginLeft: SIZES.sm,
    fontWeight: '700',
  },
  reviewText: {
    fontSize: SIZES.fontMd,
    color: COLORS.textMuted,
    marginLeft: 4,
  },

  // Sections
  sectionContainer: {
    paddingHorizontal: SIZES.base,
    marginBottom: SIZES.xl,
  },
  sectionTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },

  // Colors
  colorsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: SIZES.md,
    marginBottom: SIZES.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColorOption: {
    borderColor: COLORS.accent,
    ...SHADOWS.cardGold,
  },

  // Sizes
  sizeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sizeOption: {
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.sm,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: SIZES.radiusFull,
    marginRight: SIZES.md,
    marginBottom: SIZES.sm,
    backgroundColor: COLORS.glass,
  },
  selectedSizeOption: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },
  sizeText: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  selectedSizeText: {
    color: COLORS.background,
    fontWeight: '700',
  },

  // Material
  materialDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SIZES.md,
    paddingHorizontal: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.glass,
  },
  materialText: {
    fontSize: SIZES.fontBase,
    color: COLORS.text,
    fontWeight: '600',
  },
  materialOptions: {
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: SIZES.radius,
    marginTop: SIZES.sm,
    backgroundColor: COLORS.surface,
    ...SHADOWS.card,
  },
  materialOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.md,
    paddingHorizontal: SIZES.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  materialOptionText: {
    fontSize: SIZES.fontBase,
    color: COLORS.textSecondary,
  },
  selectedMaterialText: {
    color: COLORS.accent,
    fontWeight: '700',
  },

  // Description
  descriptionText: {
    fontSize: SIZES.fontBase,
    lineHeight: 24,
    color: COLORS.textSecondary,
    marginBottom: SIZES.sm,
  },
  readMore: {
    color: COLORS.accent,
    fontWeight: '700',
    marginTop: 4,
  },

  // Reviews
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  seeAll: {
    fontSize: SIZES.fontMd,
    color: COLORS.accent,
    fontWeight: '600',
  },
  overallRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  ratingNumber: {
    fontSize: SIZES.fontDisplay,
    fontWeight: '800',
    color: COLORS.accent,
    marginRight: SIZES.base,
  },
  ratingDetails: {
    flex: 1,
  },
  reviewCountText: {
    fontSize: SIZES.fontMd,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  ratingBars: {
    marginTop: SIZES.sm,
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  starNumber: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    width: 14,
    marginRight: 4,
    fontWeight: '600',
  },
  ratingBarContainer: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.glass,
    borderRadius: 3,
    marginHorizontal: SIZES.sm,
    overflow: 'hidden',
  },
  ratingBar: {
    height: '100%',
    borderRadius: 3,
  },
  ratingCount: {
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
    width: 35,
    textAlign: 'right',
    fontWeight: '600',
  },

  // Share
  shareContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.glass,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },

  // Bottom Bar
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.glassBorder,
    ...SHADOWS.elevated,
  },
  bottomPriceSection: {
    marginRight: SIZES.md,
  },
  bottomPriceLabel: {
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  bottomPrice: {
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.accent,
  },
  addToCartButton: {
    marginRight: SIZES.md,
  },
  addToCartInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.glass,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  buyButton: {
    flex: 1,
    borderRadius: SIZES.radiusFull,
    overflow: 'hidden',
  },
  buyButtonGradient: {
    paddingVertical: 15,
    borderRadius: SIZES.radiusFull,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyButtonText: {
    color: COLORS.background,
    fontSize: SIZES.fontBase,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});

export default ProductScreen;
