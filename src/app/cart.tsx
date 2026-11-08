import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import * as Network from 'expo-network';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { EmptyState } from '@/components/EmptyState';
import { useShop } from '@/context/ShopContext';
import { formatTSh } from '@/data/mockData';

export default function CartScreen() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useShop();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const shippingCost = cart.length > 0 ? 0 : 0; // Free shipping promo
  const totalWithShipping = cartTotal + shippingCost;

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const netState = await Network.getNetworkStateAsync();
      if (netState.isConnected === false || netState.isInternetReachable === false) {
        Alert.alert(
          'Offline',
          'Cannot complete checkout while offline. Please reconnect to the internet and try again.',
          [{ text: 'OK' }]
        );
        setIsCheckingOut(false);
        return;
      }
    } catch {
      // If check fails, proceed gracefully
    }

    setTimeout(() => {
      setIsCheckingOut(false);
      clearCart();
      Alert.alert(
        'Order Confirmed! 🎉',
        `Your order of ${formatTSh(totalWithShipping)} has been received and is being prepared for Avex Express delivery.`,
        [
          {
            text: 'Continue Shopping',
            onPress: () => router.replace('/(tabs)/shop'),
          },
        ]
      );
    }, 1200);
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={handleBack}
          activeOpacity={0.8}
          accessibilityLabel="Go back">
          <Feather name="arrow-left" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <View style={{ width: 44 }} />
      </View>

      {cart.length === 0 ? (
        <EmptyState
          icon="shopping-bag"
          title="Your cart is empty"
          subtitle="Explore our collections, discover trending flash deals, and add your favorite items!"
          actionText="Start Shopping"
          onAction={() => router.push('/(tabs)/shop')}
          containerStyle={{ flex: 1 }}
        />
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {cart.map((item, index) => (
              <View
                key={`${item.product.id}-${item.size}-${item.color}-${index}`}
                style={styles.cartCard}>
                <Image
                  source={{ uri: item.product.image }}
                  style={styles.productImage}
                  resizeMode="cover"
                />

                <View style={styles.cardDetails}>
                  <View style={styles.cardTopRow}>
                    <Text style={styles.productName} numberOfLines={1}>
                      {item.product.name}
                    </Text>
                    <TouchableOpacity
                      onPress={() =>
                        removeFromCart(item.product.id, item.size, item.color)
                      }
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      activeOpacity={0.7}>
                      <Feather name="trash-2" size={17} color={BrandColors.secondaryText} />
                    </TouchableOpacity>
                  </View>

                  {/* Variation tags */}
                  <View style={styles.variantsRow}>
                    <View style={styles.variantBadge}>
                      <Text style={styles.variantText}>Size: {item.size}</Text>
                    </View>
                    <View style={styles.variantBadge}>
                      <View
                        style={[
                          styles.colorDot,
                          { backgroundColor: item.color },
                        ]}
                      />
                      <Text style={styles.variantText}>Color</Text>
                    </View>
                  </View>

                  {/* Price & Stepper */}
                  <View style={styles.priceStepperRow}>
                    <Text style={styles.itemPrice}>
                      {formatTSh(item.product.price * item.quantity)}
                    </Text>

                    <View style={styles.stepper}>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() =>
                          updateQuantity(item.product.id, item.size, item.color, -1)
                        }
                        activeOpacity={0.7}>
                        <Feather name="minus" size={13} color={BrandColors.heading} />
                      </TouchableOpacity>

                      <Text style={styles.qtyText}>{item.quantity}</Text>

                      <TouchableOpacity
                        style={styles.stepBtnPlus}
                        onPress={() =>
                          updateQuantity(item.product.id, item.size, item.color, 1)
                        }
                        activeOpacity={0.7}>
                        <Feather name="plus" size={13} color={BrandColors.white} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {/* Order Summary Card */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Order Summary</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>{formatTSh(cartTotal)}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Shipping (Avex Express)</Text>
                <Text style={[styles.summaryValue, { color: BrandColors.success }]}>
                  Free
                </Text>
              </View>

              <View style={styles.summaryDivider} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatTSh(totalWithShipping)}</Text>
              </View>
            </View>
          </ScrollView>

          {/* Checkout Bar */}
          <View style={styles.checkoutBar}>
            <View>
              <Text style={styles.checkoutLabel}>Total Amount</Text>
              <Text style={styles.checkoutAmount}>{formatTSh(totalWithShipping)}</Text>
            </View>

            <TouchableOpacity
              style={[styles.checkoutButton, isCheckingOut && styles.checkoutButtonDisabled]}
              onPress={handleCheckout}
              disabled={isCheckingOut}
              activeOpacity={0.88}>
              {isCheckingOut ? (
                <View style={styles.checkoutLoadingRow}>
                  <ActivityIndicator size="small" color={BrandColors.white} />
                  <Text style={styles.checkoutButtonText}>Processing...</Text>
                </View>
              ) : (
                <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
              )}
            </TouchableOpacity>
          </View>
        </>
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
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.extraLarge,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: BrandColors.heading,
    marginTop: Spacing.regular,
  },
  emptySubtitle: {
    fontSize: 14,
    color: BrandColors.secondaryText,
    textAlign: 'center',
    marginTop: Spacing.small,
    lineHeight: 20,
  },
  shopNowBtn: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: Spacing.extraLarge,
    paddingVertical: 14,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.large,
    ...Shadows.primaryBtn,
  },
  shopNowBtnText: {
    color: BrandColors.white,
    fontWeight: '700',
    fontSize: 15,
  },
  cartCard: {
    flexDirection: 'row',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    marginBottom: Spacing.medium,
    ...Shadows.soft,
  },
  productImage: {
    width: 84,
    height: 84,
    borderRadius: BorderRadius.md,
    backgroundColor: BrandColors.white,
  },
  cardDetails: {
    flex: 1,
    marginLeft: Spacing.medium,
    justifyContent: 'space-between',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
    flex: 1,
    marginRight: 8,
  },
  variantsRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 4,
  },
  variantBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: BrandColors.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  colorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  variantText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  priceStepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 4,
    paddingVertical: 2,
    gap: 8,
  },
  stepBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepBtnPlus: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  summaryCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    marginTop: Spacing.small,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.heading,
    marginBottom: Spacing.medium,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.small,
  },
  summaryLabel: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.heading,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: BrandColors.border,
    marginVertical: Spacing.small,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small + 2,
    backgroundColor: BrandColors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F2',
  },
  checkoutLabel: {
    fontSize: 11,
    color: BrandColors.secondaryText,
  },
  checkoutAmount: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  checkoutButton: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 20,
    height: 42,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  checkoutButtonDisabled: {
    opacity: 0.75,
  },
  checkoutLoadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkoutButtonText: {
    color: BrandColors.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
});
