import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, StatusBar, Platform, Alert,
  KeyboardAvoidingView, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, GLASS } from '../constants/Theme';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartService from '../services/CartService';
import AnimatedButton from '../components/AnimatedButton';

const CheckoutScreen = ({ navigation }) => {
  const { cartItems, clearCart } = useCart();
  const { addOrder } = useAuth();
  const pricing = CartService.calculateTotal(cartItems);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const paymentMethods = [
    { id: 'cod', name: 'Cash on Delivery', icon: 'local-atm' },
    { id: 'card', name: 'Credit/Debit Card', icon: 'credit-card' },
    { id: 'upi', name: 'UPI Payment', icon: 'account-balance' },
  ];

  const isFormValid = () => {
    return shippingInfo.fullName.trim() &&
      shippingInfo.phone.trim() &&
      shippingInfo.address.trim() &&
      shippingInfo.city.trim() &&
      shippingInfo.zipCode.trim();
  };

  const handlePlaceOrder = async () => {
    if (!isFormValid()) {
      Alert.alert('Missing Information', 'Please fill in all shipping details.');
      return;
    }
    try {
      const order = await addOrder(cartItems, shippingInfo, paymentMethod);
      setOrderId(order.id);
      setOrderPlaced(true);
      clearCart();
    } catch (error) {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  if (orderPlaced) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <View style={styles.successContainer}>
          <View style={styles.successIconCircle}>
            <Icon name="check-circle" size={80} color={COLORS.success} />
          </View>
          <Text style={styles.successTitle}>Order Placed! 🎉</Text>
          <Text style={styles.successSubtitle}>
            Your order has been confirmed successfully.
          </Text>
          <View style={styles.orderIdCard}>
            <Text style={styles.orderIdLabel}>Order ID</Text>
            <Text style={styles.orderIdValue}>{orderId}</Text>
          </View>
          <Text style={styles.deliveryText}>
            Estimated delivery: 5-7 business days
          </Text>
          <AnimatedButton
            style={styles.continueShopping}
            onPress={() => navigation.navigate('HomeTab')}
          >
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentDark]}
              style={styles.continueGradient}
            >
              <Text style={styles.continueText}>Continue Shopping</Text>
            </LinearGradient>
          </AnimatedButton>
          <TouchableOpacity
            style={styles.viewOrdersButton}
            onPress={() => navigation.navigate('ProfileTab')}
            activeOpacity={0.7}
          >
            <Text style={styles.viewOrdersText}>View Order History</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Icon name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Shipping */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <Icon name="local-shipping" size={22} color={COLORS.accent} />
              <Text style={styles.sectionTitle}>Shipping Address</Text>
            </View>
            {[
              { key: 'fullName', label: 'Full Name', icon: 'person', keyboard: 'default' },
              { key: 'phone', label: 'Phone Number', icon: 'phone', keyboard: 'phone-pad' },
              { key: 'address', label: 'Street Address', icon: 'home', keyboard: 'default' },
              { key: 'city', label: 'City', icon: 'location-city', keyboard: 'default' },
              { key: 'zipCode', label: 'Zip Code', icon: 'pin-drop', keyboard: 'numeric' },
            ].map((field) => (
              <View key={field.key} style={styles.inputGroup}>
                <View style={styles.inputContainer}>
                  <Icon name={field.icon} size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={field.label}
                    placeholderTextColor={COLORS.textMuted}
                    value={shippingInfo[field.key]}
                    onChangeText={(text) => setShippingInfo(prev => ({ ...prev, [field.key]: text }))}
                    keyboardType={field.keyboard}
                  />
                </View>
              </View>
            ))}
          </View>

          {/* Payment */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <Icon name="payment" size={22} color={COLORS.accent} />
              <Text style={styles.sectionTitle}>Payment Method</Text>
            </View>
            {paymentMethods.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.paymentOption,
                  paymentMethod === method.id && styles.paymentOptionActive,
                ]}
                onPress={() => setPaymentMethod(method.id)}
                activeOpacity={0.7}
              >
                <Icon
                  name={method.icon}
                  size={22}
                  color={paymentMethod === method.id ? COLORS.accent : COLORS.textMuted}
                />
                <Text style={[
                  styles.paymentName,
                  paymentMethod === method.id && styles.paymentNameActive,
                ]}>
                  {method.name}
                </Text>
                <View style={[
                  styles.radioOuter,
                  paymentMethod === method.id && styles.radioOuterActive,
                ]}>
                  {paymentMethod === method.id && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Order Summary */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <Icon name="receipt" size={22} color={COLORS.accent} />
              <Text style={styles.sectionTitle}>Order Summary</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Items ({pricing.itemCount})</Text>
              <Text style={styles.summaryValue}>${pricing.subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={[styles.summaryValue, pricing.freeShipping && { color: COLORS.success }]}>
                {pricing.freeShipping ? 'FREE' : `$${pricing.shipping.toFixed(2)}`}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax</Text>
              <Text style={styles.summaryValue}>${pricing.tax.toFixed(2)}</Text>
            </View>
            {pricing.discount > 0 && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Discount</Text>
                <Text style={[styles.summaryValue, { color: COLORS.success }]}>
                  -${pricing.discount.toFixed(2)}
                </Text>
              </View>
            )}
            <View style={styles.totalDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${pricing.total.toFixed(2)}</Text>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom */}
      <View style={styles.bottomBar}>
        <AnimatedButton
          style={[styles.placeOrderButton, !isFormValid() && styles.buttonDisabled]}
          onPress={handlePlaceOrder}
          disabled={!isFormValid()}
        >
          <LinearGradient
            colors={isFormValid() ? [COLORS.accent, COLORS.accentDark] : [COLORS.textMuted, COLORS.textMuted]}
            style={styles.placeOrderGradient}
          >
            <Icon name="lock" size={18} color={isFormValid() ? COLORS.background : COLORS.textSecondary} />
            <Text style={[styles.placeOrderText, !isFormValid() && { color: COLORS.textSecondary }]}>
              Place Order • ${pricing.total.toFixed(2)}
            </Text>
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
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.text,
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.base,
    paddingTop: SIZES.base,
  },

  // Section Card
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    marginBottom: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  sectionTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: SIZES.sm,
  },

  // Input
  inputGroup: {
    marginBottom: SIZES.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glass,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    paddingHorizontal: SIZES.md,
  },
  inputIcon: {
    marginRight: SIZES.sm,
  },
  input: {
    flex: 1,
    fontSize: SIZES.fontBase,
    color: COLORS.text,
    paddingVertical: SIZES.md,
  },

  // Payment
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.md,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.glass,
    marginBottom: SIZES.sm,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  paymentOptionActive: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentGlow,
  },
  paymentName: {
    flex: 1,
    fontSize: SIZES.fontBase,
    color: COLORS.textSecondary,
    marginLeft: SIZES.md,
    fontWeight: '600',
  },
  paymentNameActive: {
    color: COLORS.accent,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterActive: {
    borderColor: COLORS.accent,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
  },

  // Summary
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.sm,
  },
  summaryLabel: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    fontWeight: '600',
  },
  totalDivider: {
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

  // Bottom
  bottomBar: {
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.glassBorder,
  },
  placeOrderButton: {
    borderRadius: SIZES.radiusFull,
    overflow: 'hidden',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  placeOrderGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: SIZES.radiusFull,
  },
  placeOrderText: {
    color: COLORS.background,
    fontSize: SIZES.fontBase,
    fontWeight: '800',
    marginLeft: SIZES.sm,
    letterSpacing: 0.5,
  },

  // Success
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.xxl,
  },
  successIconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.successLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xl,
  },
  successTitle: {
    fontSize: SIZES.fontHero,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SIZES.sm,
  },
  successSubtitle: {
    fontSize: SIZES.fontBase,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.xl,
    lineHeight: 22,
  },
  orderIdCard: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    alignItems: 'center',
  },
  orderIdLabel: {
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  orderIdValue: {
    fontSize: SIZES.fontLg,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: 1,
  },
  deliveryText: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    marginBottom: SIZES.xxl,
  },
  continueShopping: {
    borderRadius: SIZES.radiusFull,
    overflow: 'hidden',
    width: '100%',
    marginBottom: SIZES.base,
  },
  continueGradient: {
    paddingVertical: 16,
    borderRadius: SIZES.radiusFull,
    alignItems: 'center',
  },
  continueText: {
    color: COLORS.background,
    fontSize: SIZES.fontBase,
    fontWeight: '800',
  },
  viewOrdersButton: {
    paddingVertical: SIZES.md,
  },
  viewOrdersText: {
    color: COLORS.accent,
    fontSize: SIZES.fontMd,
    fontWeight: '700',
  },
});

export default CheckoutScreen;
