import React from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, StatusBar, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, GLASS } from '../constants/Theme';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import OrderService from '../services/OrderService';
import AnimatedButton from '../components/AnimatedButton';

const ProfileScreen = ({ navigation }) => {
  const { user, orders } = useAuth();
  const { getCartCount } = useCart();
  const { getWishlistCount } = useWishlist();

  const stats = [
    { label: 'Orders', value: orders.length, icon: 'receipt-long', color: COLORS.accent },
    { label: 'Cart', value: getCartCount(), icon: 'shopping-cart', color: COLORS.info },
    { label: 'Wishlist', value: getWishlistCount(), icon: 'favorite', color: COLORS.heart },
  ];

  const menuItems = [
    { label: 'My Orders', icon: 'receipt-long', screen: null },
    { label: 'Shipping Addresses', icon: 'location-on', screen: null },
    { label: 'Payment Methods', icon: 'payment', screen: null },
    { label: 'Notifications', icon: 'notifications', screen: null },
    { label: 'Help & Support', icon: 'help-outline', screen: null },
    { label: 'About JD Woods', icon: 'info-outline', screen: null },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <LinearGradient
          colors={[COLORS.surfaceLight, COLORS.surface]}
          style={styles.profileCard}
        >
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentDark]}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </Text>
            </LinearGradient>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <View style={[styles.statIconCircle, { backgroundColor: stat.color + '20' }]}>
                <Icon name={stat.icon} size={20} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Order History */}
        {orders.length > 0 && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Recent Orders</Text>
            {orders.slice(0, 5).map((order) => (
              <View key={order.id} style={styles.orderItem}>
                <View style={styles.orderLeft}>
                  <Text style={styles.orderId}>{order.id}</Text>
                  <Text style={styles.orderDate}>
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </Text>
                </View>
                <View style={styles.orderRight}>
                  <Text style={styles.orderTotal}>${order.pricing.total.toFixed(2)}</Text>
                  <View style={[
                    styles.statusBadge,
                    { backgroundColor: OrderService.getStatusColor(order.status) + '20' },
                  ]}>
                    <Text style={[
                      styles.statusText,
                      { color: OrderService.getStatusColor(order.status) },
                    ]}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Menu */}
        <View style={styles.sectionCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && { borderBottomWidth: 0 },
              ]}
              activeOpacity={0.7}
            >
              <View style={styles.menuLeft}>
                <Icon name={item.icon} size={22} color={COLORS.accent} />
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Icon name="chevron-right" size={22} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Version */}
        <Text style={styles.version}>JD Woods v1.0.0</Text>

        <View style={{ height: SIZES.xxl }} />
      </ScrollView>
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
  content: {
    flex: 1,
    paddingHorizontal: SIZES.base,
    paddingTop: SIZES.base,
  },

  // Profile
  profileCard: {
    alignItems: 'center',
    paddingVertical: SIZES.xxl,
    borderRadius: SIZES.radiusMd,
    marginBottom: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  avatarContainer: {
    marginBottom: SIZES.base,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: SIZES.fontHero,
    fontWeight: '800',
    color: COLORS.background,
  },
  userName: {
    fontSize: SIZES.fontXl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: SIZES.fontMd,
    color: COLORS.textMuted,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    marginBottom: SIZES.base,
    gap: SIZES.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  statIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  statValue: {
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: SIZES.fontXs,
    color: COLORS.textMuted,
    marginTop: 2,
    fontWeight: '500',
  },

  // Orders
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.base,
    marginBottom: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  sectionTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  orderLeft: {},
  orderId: {
    fontSize: SIZES.fontMd,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  orderDate: {
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderTotal: {
    fontSize: SIZES.fontBase,
    fontWeight: '700',
    color: COLORS.accent,
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: SIZES.sm,
    paddingVertical: 2,
    borderRadius: SIZES.radiusSm,
  },
  statusText: {
    fontSize: SIZES.fontXs,
    fontWeight: '700',
  },

  // Menu
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuLabel: {
    fontSize: SIZES.fontBase,
    color: COLORS.text,
    marginLeft: SIZES.md,
    fontWeight: '600',
  },

  // Version
  version: {
    textAlign: 'center',
    fontSize: SIZES.fontSm,
    color: COLORS.textMuted,
    marginTop: SIZES.base,
  },
});

export default ProfileScreen;
