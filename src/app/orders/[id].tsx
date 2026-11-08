import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop, PlacedOrder } from '@/context/ShopContext';
import { formatTSh } from '@/data/mockData';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function OrderDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const goBack = useSafeBack('/orders/index');
  const { getOrderById, cancelOrder, addToCart } = useShop();

  const order: PlacedOrder | undefined = getOrderById(id);

  if (!order) {
    return (
      <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={goBack}
            activeOpacity={0.8}>
            <Feather name="arrow-left" size={20} color={BrandColors.heading} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Order Details</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.notFoundCenter}>
          <Feather name="alert-circle" size={48} color={BrandColors.secondaryText} />
          <Text style={styles.notFoundTitle}>Order Not Found</Text>
          <Text style={styles.notFoundSub}>
            We could not find an order with reference #{id}.
          </Text>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={goBack}
            activeOpacity={0.85}>
            <Text style={styles.backBtnText}>View My Orders</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleCancelOrder = () => {
    Alert.alert(
      'Cancel Order',
      `Are you sure you want to cancel order #${order.id}? Any payment will be refunded to your Avex Wallet.`,
      [
        { text: 'Keep Order', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            cancelOrder(order.id);
            Alert.alert('Order Cancelled', 'Your order has been cancelled.');
          },
        },
      ]
    );
  };

  const handleBuyAgain = () => {
    order.items.forEach((item) => {
      addToCart(item.product, item.size, item.color, item.quantity);
    });
    router.push('/cart');
  };

  const getStatusIcon = (status: PlacedOrder['status']) => {
    switch (status) {
      case 'Processing':
        return <Feather name="clock" size={22} color={BrandColors.primary} />;
      case 'Shipped':
        return <Feather name="truck" size={22} color="#2563EB" />;
      case 'Delivered':
        return <Feather name="check-circle" size={22} color={BrandColors.success} />;
      case 'Cancelled':
        return <Feather name="x-circle" size={22} color="#EF4444" />;
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={goBack}
          activeOpacity={0.8}
          accessibilityLabel="Go back">
          <Feather name="arrow-left" size={20} color={BrandColors.heading} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Order #{order.id}</Text>

        <TouchableOpacity
          style={styles.iconCircle}
          onPress={() => router.push('/settings/help-support')}
          activeOpacity={0.8}
          accessibilityLabel="Support">
          <Feather name="help-circle" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Status Banner Card */}
        <View style={styles.statusBanner}>
          <View style={styles.statusIconWrap}>{getStatusIcon(order.status)}</View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statusTitle}>Order is {order.status}</Text>
            <Text style={styles.statusSub}>
              {order.status === 'Delivered'
                ? 'Delivered successfully to your address'
                : `Estimated arrival: ${order.estimatedDelivery}`}
            </Text>
          </View>
        </View>

        {/* Quick Tracking Button */}
        {order.status !== 'Cancelled' && (
          <TouchableOpacity
            style={styles.trackingCardBtn}
            onPress={() =>
              router.push({
                pathname: '/orders/track',
                params: { orderId: order.id },
              })
            }
            activeOpacity={0.88}>
            <View style={styles.trackingCardLeft}>
              <View style={styles.truckIconCircle}>
                <Feather name="map-pin" size={16} color={BrandColors.white} />
              </View>
              <View>
                <Text style={styles.trackingCardTitle}>Tracking #{order.trackingNumber}</Text>
                <Text style={styles.trackingCardSub}>Live updates via Avex Express</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={18} color={BrandColors.primary} />
          </TouchableOpacity>
        )}

        {/* Delivery Address */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Ionicons name="location-sharp" size={16} color={BrandColors.primary} />
            <Text style={styles.sectionTitle}>Delivery Destination</Text>
          </View>
          <View style={styles.addressBox}>
            <Text style={styles.recipientName}>{order.shippingAddress.fullName}</Text>
            <Text style={styles.recipientPhone}>{order.shippingAddress.phoneNumber}</Text>
            <Text style={styles.recipientAddress}>
              {order.shippingAddress.street}, {order.shippingAddress.district},{' '}
              {order.shippingAddress.region}
            </Text>
          </View>
        </View>

        {/* Items Summary */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Purchased Items ({order.items.length})</Text>
          <View style={styles.itemsList}>
            {order.items.map((item, idx) => (
              <View
                key={`${item.product.id}-${idx}`}
                style={styles.itemRow}>
                <Image source={{ uri: item.product.image }} style={styles.itemThumb} />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemTitle} numberOfLines={2}>
                    {item.product.name}
                  </Text>
                  <View style={styles.variantRow}>
                    <Text style={styles.variantChip}>Size: {item.size}</Text>
                    <Text style={styles.variantChip}>Qty: {item.quantity}</Text>
                  </View>
                  <Text style={styles.itemPrice}>
                    {formatTSh(item.product.price * item.quantity)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Payment Info & Breakdown */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Payment & Price Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Payment Method</Text>
            <Text style={styles.summaryValue}>{order.paymentMethod}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Order Date</Text>
            <Text style={styles.summaryValue}>{order.date}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items Subtotal</Text>
            <Text style={styles.summaryValue}>{formatTSh(order.subtotal)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text
              style={[
                styles.summaryValue,
                order.shippingFee === 0 && { color: BrandColors.success },
              ]}>
              {order.shippingFee === 0 ? 'Free' : formatTSh(order.shippingFee)}
            </Text>
          </View>

          {order.discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: BrandColors.primary }]}>
                Discount
              </Text>
              <Text style={[styles.summaryValue, { color: BrandColors.primary }]}>
                - {formatTSh(order.discount)}
              </Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>{formatTSh(order.total)}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.bottomActions}>
          {order.status === 'Processing' && (
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={handleCancelOrder}
              activeOpacity={0.8}>
              <Feather name="x" size={16} color="#EF4444" />
              <Text style={styles.cancelBtnText}>Cancel Order</Text>
            </TouchableOpacity>
          )}

          {order.status === 'Delivered' && (
            <TouchableOpacity
              style={styles.buyAgainBtn}
              onPress={handleBuyAgain}
              activeOpacity={0.88}>
              <Feather name="rotate-ccw" size={16} color={BrandColors.white} />
              <Text style={styles.buyAgainBtnText}>Buy Again</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F6F8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    backgroundColor: BrandColors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDF1',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  scrollContent: {
    padding: Spacing.regular,
    paddingBottom: Spacing.massive,
    gap: Spacing.medium,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    gap: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  statusIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.cardGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  statusSub: {
    fontSize: 12.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  trackingCardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF2EB',
    borderRadius: BorderRadius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FFD9C6',
  },
  trackingCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  truckIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackingCardTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  trackingCardSub: {
    fontSize: 11.5,
    color: BrandColors.primary,
    marginTop: 2,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.small,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: BrandColors.heading,
    marginBottom: Spacing.small,
  },
  addressBox: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  recipientName: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  recipientPhone: {
    fontSize: 12.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  recipientAddress: {
    fontSize: 13,
    color: BrandColors.body,
    marginTop: 4,
    lineHeight: 18,
  },
  itemsList: {
    gap: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemThumb: {
    width: 58,
    height: 58,
    borderRadius: BorderRadius.md,
    backgroundColor: '#ECECEC',
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    lineHeight: 18,
  },
  variantRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 3,
  },
  variantChip: {
    fontSize: 11,
    color: BrandColors.secondaryText,
  },
  itemPrice: {
    fontSize: 13.5,
    fontWeight: '800',
    color: BrandColors.heading,
    marginTop: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  divider: {
    height: 1,
    backgroundColor: '#ECECEC',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  bottomActions: {
    gap: 10,
    marginTop: Spacing.small,
  },
  buyAgainBtn: {
    backgroundColor: BrandColors.primary,
    height: 48,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadows.primaryBtn,
  },
  buyAgainBtnText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  cancelBtn: {
    backgroundColor: '#FEE2E2',
    height: 46,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cancelBtnText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '700',
  },
  notFoundCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.large,
  },
  notFoundTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
    marginTop: Spacing.medium,
  },
  notFoundSub: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    marginTop: 4,
    textAlign: 'center',
  },
  backBtn: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.large,
  },
  backBtnText: {
    color: BrandColors.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
