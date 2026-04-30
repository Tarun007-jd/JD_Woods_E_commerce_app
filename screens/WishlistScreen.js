import React from 'react';
import {
  StyleSheet, Text, View, FlatList, SafeAreaView,
  StatusBar, Platform,
} from 'react-native';
import { COLORS, SIZES } from '../constants/Theme';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import Toast from 'react-native-toast-message';

const WishlistScreen = ({ navigation }) => {
  const { wishlistItems, toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Wishlist</Text>
        </View>
        <EmptyState
          icon="favorite-border"
          title="Your Wishlist is Empty"
          subtitle="Save your favorite furniture pieces here for easy access later. Tap the heart icon on any product!"
          buttonText="Browse Collection"
          onButtonPress={() => navigation.navigate('HomeTab')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Wishlist</Text>
        <Text style={styles.countText}>{wishlistItems.length} items</Text>
      </View>

      <FlatList
        data={wishlistItems}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            compact
            onPress={() => navigation.navigate('HomeTab', {
              screen: 'Product',
              params: { productId: item.id },
            })}
            onWishlistToggle={toggleWishlist}
            isWishlisted={isInWishlist(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
  countText: {
    fontSize: SIZES.fontMd,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: SIZES.sm,
    paddingTop: SIZES.md,
    paddingBottom: SIZES.xxl,
  },
});

export default WishlistScreen;
