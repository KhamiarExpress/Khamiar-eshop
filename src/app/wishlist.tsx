import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';
import { formatTSh } from '@/data/mockData';
import { EmptyState } from '@/components/EmptyState';

export default function WishlistScreen() {
  const router = useRouter();
  const { products, wishlist, toggleWishlist, addToCart, cartCount } = useShop();
  const [movingId, setMovingId] = useState<string | null>(null);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  const handleMoveToCart = (product: (typeof products)[0]) => {
    setMovingId(product.id);
    const size = product.sizes?.[0] || 'M';
    const color = product.colors?.[0]?.value || '#1A1A1A';

    addToCart(product, size, color, 1);

    setTimeout(() => {
      setMovingId(null);
      Alert.alert(
        'Added to Cart! 🛒',
        `"${product.name}" has been added to your shopping cart.`,
        [
          { text: 'Keep Browsing', style: 'cancel' },
          { text: 'View Cart', onPress: () => router.push('/cart') },
        ]
      );
    }, 200);
  };

  const handleMoveAllToCart = () => {
    if (wishlistProducts.length === 0) return;

    Alert.alert(
      'Move All to Cart?',
      `Add all ${wishlistProducts.length} items to your shopping cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Move All',
          style: 'default',
          onPress: () => {
            wishlistProducts.forEach((product) => {
              const size = product.sizes?.[0] || 'M';
              const color = product.colors?.[0]?.value || '#1A1A1A';
              addToCart(product, size, color, 1);
            });
            Alert.alert(
              'Success!',
              `All ${wishlistProducts.length} items have been added to your cart.`,
              [
                { text: 'Continue Shopping', style: 'cancel' },
                { text: 'Go to Cart', onPress: () => router.push('/cart') },
              ]
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.7}
          accessibilityLabel="Go back">
          <Feather name="arrow-left" size={20} color={BrandColors.heading} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>My Wishlist</Text>
          {wishlistProducts.length > 0 && (
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{wishlistProducts.length}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => router.push('/cart')}
          activeOpacity={0.7}
          accessibilityLabel="Shopping Cart">
          <Feather name="shopping-bag" size={20} color={BrandColors.heading} />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {wishlistProducts.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Your Wishlist is Empty"
          subtitle="Explore our trending collections, discover flash deals, and tap the heart icon to save items for later!"
          actionText="Explore Products"
          onAction={() => router.push('/(tabs)/shop')}
          containerStyle={{ flex: 1 }}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Subheader action bar */}
          <View style={styles.topBar}>
            <Text style={styles.savedCountText}>
              {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'item' : 'items'}
            </Text>
            <TouchableOpacity
              style={styles.moveAllBtn}
              onPress={handleMoveAllToCart}
              activeOpacity={0.7}>
              <Feather name="plus-circle" size={15} color={BrandColors.primary} />
              <Text style={styles.moveAllText}>Move All to Cart</Text>
            </TouchableOpacity>
          </View>

          {/* Product cards */}
          {wishlistProducts.map((product) => {
            const isMoving = movingId === product.id;
            return (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                activeOpacity={0.9}
                onPress={() => router.push(`/product/${product.id}`)}>
                {/* Product Image */}
                <View style={styles.imageWrapper}>
                  <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                  />
                  {product.discountPercent ? (
                    <View style={styles.discountTag}>
                      <Text style={styles.discountText}>-{product.discountPercent}%</Text>
                    </View>
                  ) : null}
                </View>

                {/* Details */}
                <View style={styles.cardInfo}>
                  <View style={styles.infoTop}>
                    <Text style={styles.categoryText}>{product.category.toUpperCase()}</Text>
                    <TouchableOpacity
                      onPress={() => toggleWishlist(product.id)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      activeOpacity={0.7}>
                      <Ionicons name="heart" size={19} color={BrandColors.primary} />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.productName} numberOfLines={2}>
                    {product.name}
                  </Text>

                  {/* Rating & Sold count */}
                  <View style={styles.ratingRow}>
                    <Feather name="star" size={12} color="#F59E0B" />
                    <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
                    {product.soldCount && (
                      <Text style={styles.soldText}>• {product.soldCount} sold</Text>
                    )}
                  </View>

                  {/* Price & Actions Row */}
                  <View style={styles.priceActionRow}>
                    <View style={styles.priceCol}>
                      <Text style={styles.priceText}>{formatTSh(product.price)}</Text>
                      {product.originalPrice ? (
                        <Text style={styles.originalPriceText}>
                          {formatTSh(product.originalPrice)}
                        </Text>
                      ) : null}
                    </View>

                    <TouchableOpacity
                      style={[styles.addToCartBtn, isMoving && styles.addToCartBtnDisabled]}
                      onPress={() => handleMoveToCart(product)}
                      disabled={isMoving}
                      activeOpacity={0.85}>
                      <Feather name="shopping-bag" size={14} color={BrandColors.white} />
                      <Text style={styles.addToCartText}>
                        {isMoving ? 'Adding...' : 'Add to Cart'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  countBadge: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#FFD9C6',
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  cartButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: BrandColors.primary,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: BrandColors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    paddingBottom: Spacing.extraLarge * 2,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.medium,
  },
  savedCountText: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
  moveAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  moveAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    marginBottom: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.card,
  },
  imageWrapper: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    backgroundColor: '#EAEAEF',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountTag: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#EF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  discountText: {
    color: BrandColors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  cardInfo: {
    flex: 1,
    marginLeft: Spacing.medium,
    justifyContent: 'space-between',
  },
  infoTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.secondaryText,
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
    lineHeight: 18,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  soldText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
  },
  priceActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  priceCol: {
    flexDirection: 'column',
  },
  priceText: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  originalPriceText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    textDecorationLine: 'line-through',
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    ...Shadows.primaryBtn,
  },
  addToCartBtnDisabled: {
    opacity: 0.6,
  },
  addToCartText: {
    color: BrandColors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
