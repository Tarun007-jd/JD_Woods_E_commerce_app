import React from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  Image, SafeAreaView, StatusBar, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, GLASS } from '../constants/Theme';
import { useCart } from '../context/CartContext';
import CartService from '../services/CartService';
import QuantitySelector from '../components/QuantitySelector';
import AnimatedButton from '../components/AnimatedButton';
import EmptyState from '../components/EmptyState';

const CartScreen = ({ navigation }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const pricing = CartService.calculateTotal(cartItems);

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Cart</Text>
          <View style={{ width: 40 }} />
        </View>
        <EmptyState
          icon="shopping-cart"
          title="Your Cart is Empty"
          subtitle="Looks like you haven't added any furniture to your cart yet. Start browsing our premium collection!"
          buttonText="Start Shopping"
          onButtonPress={() => navigation.navigate('HomeTab')}
        />
      </SafeAreaView>
    );
  }

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearCart },
      ]
    );
  };

  const handleRemoveItem = (item) => {
    removeFromCart(item.id, item.selectedColor, item.selectedSize, item.selectedMaterial);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity onPress={handleClearCart} activeOpacity={0.7}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        {cartItems.map((item, index) => (
          <View key={`${item.id}-${item.selectedColor}-${item.selectedSize}-${index}`} style={styles.cartItem}>
            <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
            <View style={styles.itemInfo}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                <TouchableOpacity
                  onPress={() => handleRemoveItem(item)}
                  activeOpacity={0.7}
                  style={styles.removeButton}
                >
                  <Icon name="close" size={18} color={COLORS.textMuted} />
                </TouchableOpacity>
              </View>
              <View style={styles.itemOptions}>
                {item.selectedSize && (
                  <View style={styles.optionChip}>
                    <Text style={styles.optionText}>{item.selectedSize}</Text>
                  </View>
                )}
                {item.selectedColor && (
                  <View style={[styles.colorDot, { backgroundColor: item.selectedColor }]} />
                )}
              </View>
              <View style={styles.itemBottom}>
                <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
                <QuantitySelector
                  quantity={item.quantity}
                  onIncrease={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor, item.selectedSize, item.selectedMaterial)}
                  onDecrease={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor, item.selectedSize, item.selectedMaterial)}
                  compact
                />
              </View>
            </View>
          </View>
        ))}

        {/* Promo Banner */}
        {pricing.freeShipping && (
          <View style={styles.freeShippingBanner}>
            <Icon name="local-shipping" size={20} color={COLORS.success} />
            <Text style={styles.freeShippingText}>🎉 You qualify for FREE shipping!</Text>
          </View>
        )}

        {/* Price Breakdown */}
        <View style={styles.pricingCard}>
          <Text style={styles.pricingTitle}>Order Summary</Text>
          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>Subtotal ({pricing.itemCount} items)</Text>
            <Text style={styles.pricingValue}>${pricing.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>Tax</Text>
            <Text style={styles.pricingValue}>${pricing.tax.toFixed(2)}</Text>
          </View>
          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>Shipping</Text>
            <Text style={[styles.pricingValue, pricing.freeShipping && styles.freeText]}>
              {pricing.freeShipping ? 'FREE' : `$${pricing.shipping.toFixed(2)}`}
            </Text>
          </View>
          {pricing.discount > 0 && (
            <View style={styles.pricingRow}>
              <Text style={styles.pricingLabel}>Discount (10%)</Text>
              <Text style={[styles.pricingValue, styles.discountValue]}>-${pricing.discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.divider} />
          <View style={styles.pricingRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${pricing.total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Checkout */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceSection}>
          <Text style={styles.bottomPriceLabel}>Total</Text>
          <Text style={styles.bottomPrice}>${pricing.total.toFixed(2)}</Text>
        </View>
        <AnimatedButton style={styles.checkoutButton} onPress={() => navigation.navigate('Checkout')}>
          <LinearGradient
            colors={[COLORS.accent, COLORS.accentDark]}
            style={styles.checkoutGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.checkoutText}>Checkout</Text>
            <Icon name="arrow-forward" size={20} color={COLORS.background} />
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
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  headerTitle: {
    fontSize: SIZES.fontXxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  clearText: {
    fontSize: SIZES.fontMd,
    color: COLORS.danger,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.base,
    paddingTop: SIZES.base,
  },

  // Cart Item
  cartItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.md,
    marginBottom: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surfaceLight,
  },
  itemInfo: {
    flex: 1,
    marginLeft: SIZES.md,
    justifyContent: 'space-between',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemName: {
    fontSize: SIZES.fontMd,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
    marginRight: SIZES.sm,
  },
  removeButton: {
    padding: 4,
  },
  itemOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  optionChip: {
    backgroundColor: COLORS.glass,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: SIZES.radiusSm,
    marginRight: SIZES.sm,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  optionText: {
    fontSize: SIZES.fontXs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  itemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: SIZES.fontBase,
    fontWeight: '800',
    color: COLORS.accent,
  },

  // Free Shipping
  freeShippingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.successLight,
    paddingVertical: SIZES.md,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.success + '33',
  },
  freeShippingText: {
    color: COLORS.success,
    fontSize: SIZES.fontMd,
    fontWeight: '600',
    marginLeft: SIZES.sm,
  },

  // Pricing
  pricingCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  pricingTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.sm,
  },
  pricingLabel: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
  },
  pricingValue: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    fontWeight: '600',
  },
  freeText: {
    color: COLORS.success,
    fontWeight: '700',
  },
  discountValue: {
    color: COLORS.success,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.glassBorder,
    marginVertical: SIZES.md,
  },
  totalLabel: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.accent,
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
    marginRight: SIZES.base,
  },
  bottomPriceLabel: {
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
  },
  bottomPrice: {
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.accent,
  },
  checkoutButton: {
    flex: 1,
    borderRadius: SIZES.radiusFull,
    overflow: 'hidden',
  },
  checkoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: SIZES.radiusFull,
  },
  checkoutText: {
    color: COLORS.background,
    fontSize: SIZES.fontBase,
    fontWeight: '800',
    marginRight: SIZES.sm,
    letterSpacing: 0.5,
  },
});

export default CartScreen;
