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
import { Feather } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop, PlacedOrder } from '@/context/ShopContext';
import { formatTSh } from '@/data/mockData';
import { EmptyState } from '@/components/EmptyState';
import { useSafeBack } from '@/hooks/useSafeBack';

const ORDER_TABS = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] as const;
type OrderTab = typeof ORDER_TABS[number];

export default function OrdersListScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/(tabs)/profile');
  const { orders, addToCart } = useShop();
  const [activeTab, setActiveTab] = useState<OrderTab>('All');

  const filteredOrders =
    activeTab === 'All'
      ? orders
      : orders.filter((o) => o.status.toLowerCase() === activeTab.toLowerCase());

  const handleBuyAgain = (order: PlacedOrder) => {
    order.items.forEach((item) => {
      addToCart(item.product, item.size, item.color, item.quantity);
    });
    Alert.alert(
      'Added to Cart! 🛒',
      `Items from order #${order.id} have been added to your shopping cart.`,
      [
        { text: 'View Cart', onPress: () => router.push('/cart') },
        { text: 'Stay Here', style: 'cancel' },
      ]
    );
  };

  const getStatusBadgeStyle = (status: PlacedOrder['status']) => {
    switch (status) {
      case 'Processing':
        return { bg: '#FFF2EB', text: BrandColors.primary };
      case 'Shipped':
        return { bg: '#EFF6FF', text: '#2563EB' };
      case 'Delivered':
        return { bg: '#EAF9F1', text: BrandColors.success };
      case 'Cancelled':
        return { bg: '#FEE2E2', text: '#EF4444' };
      default:
        return { bg: '#F3F4F6', text: BrandColors.heading };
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

        <Text style={styles.headerTitle}>My Orders</Text>

        <View style={styles.headerCountBadge}>
          <Text style={styles.headerCountText}>{orders.length}</Text>
        </View>
      </View>

      {/* Filter Tabs Slider */}
      <View style={styles.tabsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScroll}>
          {ORDER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            const count =
              tab === 'All'
                ? orders.length
                : orders.filter((o) => o.status.toLowerCase() === tab.toLowerCase()).length;

            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabChip, isActive && styles.tabChipActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}>
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab}
                </Text>
                {count > 0 && (
                  <View
                    style={[
                      styles.tabCountPill,
                      isActive && styles.tabCountPillActive,
                    ]}>
                    <Text
                      style={[
                        styles.tabCountPillText,
                        isActive && styles.tabCountPillTextActive,
                      ]}>
                      {count}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Orders List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon="package"
            title={`No ${activeTab === 'All' ? '' : activeTab} orders`}
            subtitle={
              activeTab === 'All'
                ? 'You have not placed any orders yet. Discover hot deals and trending items in our store!'
                : `You currently have no orders in "${activeTab}" status.`
            }
            actionText="Start Shopping"
            onAction={() => router.push('/(tabs)/shop')}
            containerStyle={{ marginTop: 40 }}
          />
        ) : (
          filteredOrders.map((order) => {
            const badgeStyle = getStatusBadgeStyle(order.status);
            const totalItemsCount = order.items.reduce((a, b) => a + b.quantity, 0);

            return (
              <View key={order.id} style={styles.orderCard}>
                {/* Order Top Meta */}
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.orderIdText}>#{order.id}</Text>
                    <Text style={styles.orderDateText}>{order.date}</Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: badgeStyle.bg },
                    ]}>
                    <Text
                      style={[
                        styles.statusBadgeText,
                        { color: badgeStyle.text },
                      ]}>
                      {order.status}
                    </Text>
                  </View>
                </View>

                {/* Items in this order */}
                <View style={styles.itemsWrapper}>
                  {order.items.map((item, idx) => (
                    <View
                      key={`${item.product.id}-${idx}`}
                      style={styles.itemRow}>
                      <Image
                        source={{ uri: item.product.image }}
                        style={styles.itemThumb}
                      />
                      <View style={styles.itemInfo}>
                        <Text style={styles.itemTitle} numberOfLines={1}>
                          {item.product.name}
                        </Text>
                        <Text style={styles.itemSubtitle}>
                          Size: {item.size} • Qty: {item.quantity}
                        </Text>
                        <Text style={styles.itemPrice}>
                          {formatTSh(item.product.price * item.quantity)}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>

                {/* Total and actions */}
                <View style={styles.cardFooter}>
                  <View>
                    <Text style={styles.footerLabel}>
                      Total ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}):
                    </Text>
                    <Text style={styles.footerTotal}>{formatTSh(order.total)}</Text>
                  </View>

                  <View style={styles.cardActions}>
                    {order.status !== 'Cancelled' && (
                      <TouchableOpacity
                        style={styles.trackActionBtn}
                        onPress={() =>
                          router.push({
                            pathname: '/orders/track',
                            params: { orderId: order.id },
                          })
                        }
                        activeOpacity={0.8}>
                        <Feather name="truck" size={13} color={BrandColors.white} />
                        <Text style={styles.trackActionText}>Track</Text>
                      </TouchableOpacity>
                    )}

                    {order.status === 'Delivered' && (
                      <TouchableOpacity
                        style={styles.detailsActionBtn}
                        onPress={() => handleBuyAgain(order)}
                        activeOpacity={0.8}>
                        <Feather name="rotate-ccw" size={13} color={BrandColors.heading} />
                        <Text style={styles.detailsActionText}>Buy Again</Text>
                      </TouchableOpacity>
                    )}

                    <TouchableOpacity
                      style={styles.detailsActionBtn}
                      onPress={() =>
                        router.push({
                          pathname: '/orders/[id]',
                          params: { id: order.id },
                        })
                      }
                      activeOpacity={0.8}>
                      <Text style={styles.detailsActionText}>Details</Text>
                      <Feather name="chevron-right" size={14} color={BrandColors.heading} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}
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
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  headerCountBadge: {
    backgroundColor: BrandColors.cardGray,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  headerCountText: {
    fontSize: 12,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  tabsWrapper: {
    backgroundColor: BrandColors.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDF1',
  },
  tabsScroll: {
    paddingHorizontal: Spacing.regular,
    gap: 8,
    alignItems: 'center',
  },
  tabChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 34,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.lightGray,
  },
  tabChipActive: {
    backgroundColor: BrandColors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  tabTextActive: {
    color: BrandColors.white,
  },
  tabCountPill: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8,
  },
  tabCountPillActive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  tabCountPillText: {
    fontSize: 10,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  tabCountPillTextActive: {
    color: BrandColors.white,
  },
  scrollContent: {
    padding: Spacing.regular,
    paddingBottom: Spacing.massive,
    gap: Spacing.medium,
  },
  orderCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F3',
  },
  orderIdText: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  orderDateText: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  statusBadgeText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  itemsWrapper: {
    paddingVertical: 10,
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemThumb: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#ECECEC',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  itemSubtitle: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.heading,
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F3',
  },
  footerLabel: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
  },
  footerTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.primary,
    marginTop: 1,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trackActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 12,
    height: 32,
    borderRadius: BorderRadius.full,
  },
  trackActionText: {
    color: BrandColors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  detailsActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: BrandColors.cardGray,
    borderWidth: 1,
    borderColor: '#ECECEC',
    paddingHorizontal: 10,
    height: 32,
    borderRadius: BorderRadius.full,
  },
  detailsActionText: {
    color: BrandColors.heading,
    fontSize: 12,
    fontWeight: '700',
  },
});
