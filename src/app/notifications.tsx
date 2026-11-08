import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing } from '@/constants/theme';
import { EmptyState } from '@/components/EmptyState';

interface NotificationItem {
  id: string;
  type: 'order' | 'promo' | 'wallet';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  route?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'order',
    title: 'Package Out for Delivery! 🚚',
    message: 'Your order #AVX-89240 is on the delivery motorcycle with Juma Rashid. Estimated delivery in 25 mins.',
    time: '12m ago',
    isRead: false,
    route: '/orders/track',
  },
  {
    id: 'n-2',
    type: 'wallet',
    title: 'Cashback Credited! 💰',
    message: '+TSh 1,780 VIP cashback bonus has been deposited into your Avex Wallet.',
    time: '2h ago',
    isRead: false,
    route: '/wallet',
  },
  {
    id: 'n-3',
    type: 'promo',
    title: '11.11 Mega Sale is LIVE! 🔥',
    message: 'Enjoy up to 40% OFF audio gear and fashion. Use code SALE20 at checkout for an extra 20% discount!',
    time: '5h ago',
    isRead: false,
    route: '/coupons',
  },
  {
    id: 'n-4',
    type: 'order',
    title: 'Order Confirmed #AVX-89240',
    message: 'We have received your payment via Vodacom M-Pesa. Order is now being prepared for dispatch.',
    time: 'Yesterday',
    isRead: true,
    route: '/orders/index',
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<'all' | 'order' | 'promo' | 'wallet'>('all');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    Alert.alert('All Caught Up!', 'All notifications have been marked as read.');
  };

  const handleNotificationPress = (item: NotificationItem) => {
    // Mark as read
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );

    if (item.route) {
      router.push(item.route as any);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'all') return true;
    return n.type === activeTab;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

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

        <View style={styles.headerTitleCenter}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.markReadBtn}
          onPress={handleMarkAllRead}
          activeOpacity={0.7}>
          <Feather name="check-circle" size={19} color={BrandColors.primary} />
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'all' && styles.tabBtnActive]}
          onPress={() => setActiveTab('all')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'all' && styles.tabBtnTextActive,
            ]}>
            All ({notifications.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'order' && styles.tabBtnActive]}
          onPress={() => setActiveTab('order')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'order' && styles.tabBtnTextActive,
            ]}>
            Orders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'promo' && styles.tabBtnActive]}
          onPress={() => setActiveTab('promo')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'promo' && styles.tabBtnTextActive,
            ]}>
            Promos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'wallet' && styles.tabBtnActive]}
          onPress={() => setActiveTab('wallet')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'wallet' && styles.tabBtnTextActive,
            ]}>
            Wallet
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          icon="bell"
          title="No notifications yet"
          subtitle="You are all caught up! Check back soon for shipping updates, discounts, and flash drop alerts."
          actionText="Browse Home Deals"
          onAction={() => router.push('/(tabs)')}
          containerStyle={{ flex: 1 }}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {filteredNotifications.map((item) => {
            const isOrder = item.type === 'order';
            const isWallet = item.type === 'wallet';
            const isPromo = item.type === 'promo';

            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.notificationCard, !item.isRead && styles.cardUnread]}
                onPress={() => handleNotificationPress(item)}
                activeOpacity={0.88}>
                {/* Icon Circle */}
                <View
                  style={[
                    styles.typeIconCircle,
                    isOrder && { backgroundColor: '#FFF2EB' },
                    isWallet && { backgroundColor: '#ECFDF5' },
                    isPromo && { backgroundColor: '#FEF3C7' },
                  ]}>
                  {isOrder && (
                    <Feather name="truck" size={18} color={BrandColors.primary} />
                  )}
                  {isWallet && (
                    <Feather name="dollar-sign" size={18} color="#10B981" />
                  )}
                  {isPromo && (
                    <Ionicons name="pricetag" size={17} color="#D97706" />
                  )}
                </View>

                {/* Content */}
                <View style={styles.cardContent}>
                  <View style={styles.cardHeaderRow}>
                    <Text
                      style={[
                        styles.cardTitle,
                        !item.isRead && styles.cardTitleUnread,
                      ]}>
                      {item.title}
                    </Text>
                    {!item.isRead && <View style={styles.dotUnread} />}
                  </View>

                  <Text style={styles.cardMessage}>{item.message}</Text>

                  <View style={styles.cardFooterRow}>
                    <Text style={styles.timeText}>{item.time}</Text>
                    {item.route && (
                      <View style={styles.tapRow}>
                        <Text style={styles.tapText}>View Details</Text>
                        <Feather name="chevron-right" size={12} color={BrandColors.primary} />
                      </View>
                    )}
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
  headerTitleCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  unreadBadge: {
    backgroundColor: BrandColors.primary,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  unreadBadgeText: {
    color: BrandColors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  markReadBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.cardGray,
  },
  tabBtnActive: {
    backgroundColor: BrandColors.heading,
  },
  tabBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.secondaryText,
  },
  tabBtnTextActive: {
    color: BrandColors.white,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    paddingBottom: Spacing.extraLarge * 2,
    gap: 10,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  cardUnread: {
    backgroundColor: '#FFF9F5',
    borderColor: '#FFD9C6',
    borderLeftWidth: 4,
    borderLeftColor: BrandColors.primary,
  },
  typeIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: Spacing.medium,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.heading,
    flex: 1,
  },
  cardTitleUnread: {
    fontWeight: '800',
  },
  dotUnread: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: BrandColors.primary,
    marginLeft: 6,
  },
  cardMessage: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    lineHeight: 18,
    marginTop: 3,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  timeText: {
    fontSize: 11,
    color: '#9E9EA7',
  },
  tapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  tapText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
});
