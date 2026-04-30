import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AnimatedButton from './AnimatedButton';
import RatingStars from './RatingStars';
import { COLORS, SIZES, SHADOWS, GLASS } from '../constants/Theme';

const ProductCard = ({ product, onPress, onWishlistToggle, isWishlisted, compact = false }) => {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  if (compact) {
    return (
      <AnimatedButton style={styles.compactCard} onPress={onPress}>
        <View style={styles.compactImageContainer}>
          <Image source={product.image} style={styles.compactImage} resizeMode="cover" />
          {discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{discount}%</Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.heartButton}
            onPress={(e) => { e.stopPropagation?.(); onWishlistToggle?.(product); }}
            activeOpacity={0.7}
          >
            <Icon
              name={isWishlisted ? 'favorite' : 'favorite-border'}
              size={18}
              color={isWishlisted ? COLORS.heart : COLORS.textSecondary}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.compactInfo}>
          <Text style={styles.compactName} numberOfLines={1}>{product.name}</Text>
          <View style={styles.compactPriceRow}>
            <Text style={styles.compactPrice}>${product.price}</Text>
            {product.originalPrice && (
              <Text style={styles.compactOrigPrice}>${product.originalPrice}</Text>
            )}
          </View>
          <View style={styles.compactRatingRow}>
            <RatingStars rating={product.rating} size={10} showEmpty={false} />
            <Text style={styles.compactRatingText}>{product.rating}</Text>
          </View>
        </View>
      </AnimatedButton>
    );
  }

  return (
    <AnimatedButton style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image source={product.image} style={styles.image} resizeMode="cover" />
        {discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.heartButton}
          onPress={(e) => { e.stopPropagation?.(); onWishlistToggle?.(product); }}
          activeOpacity={0.7}
        >
          <Icon
            name={isWishlisted ? 'favorite' : 'favorite-border'}
            size={20}
            color={isWishlisted ? COLORS.heart : COLORS.textSecondary}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <View style={styles.ratingRow}>
          <RatingStars rating={product.rating} size={12} showEmpty={false} />
          <Text style={styles.ratingText}>{product.rating}</Text>
          {product.reviewCount && (
            <Text style={styles.reviewCount}>({product.reviewCount})</Text>
          )}
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>${product.originalPrice}</Text>
          )}
        </View>
      </View>
    </AnimatedButton>
  );
};

const styles = StyleSheet.create({
  // ─── STANDARD CARD ──────────────────
  card: {
    width: SIZES.trendingCardWidth,
    marginRight: SIZES.base,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.surface,
    ...SHADOWS.card,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 140,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: SIZES.radiusSm,
  },
  discountText: {
    color: COLORS.background,
    fontSize: SIZES.fontXs,
    fontWeight: '800',
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    padding: SIZES.md,
  },
  name: {
    fontSize: SIZES.fontMd,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
    lineHeight: 18,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingText: {
    fontSize: SIZES.fontSm,
    color: COLORS.accentLight,
    marginLeft: 4,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: SIZES.fontXs,
    color: COLORS.textMuted,
    marginLeft: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: SIZES.fontBase,
    fontWeight: '800',
    color: COLORS.accent,
  },
  originalPrice: {
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },

  // ─── COMPACT CARD (GRID) ───────────
  compactCard: {
    flex: 1,
    margin: 6,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.surface,
    ...SHADOWS.card,
    overflow: 'hidden',
  },
  compactImageContainer: {
    position: 'relative',
    height: 130,
  },
  compactImage: {
    width: '100%',
    height: '100%',
  },
  compactInfo: {
    padding: SIZES.sm,
  },
  compactName: {
    fontSize: SIZES.fontSm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  compactPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  compactPrice: {
    fontSize: SIZES.fontMd,
    fontWeight: '800',
    color: COLORS.accent,
  },
  compactOrigPrice: {
    fontSize: SIZES.fontXs,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
    marginLeft: 6,
  },
  compactRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactRatingText: {
    fontSize: SIZES.fontXs,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
});

export default ProductCard;
