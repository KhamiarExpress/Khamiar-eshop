import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { USER_PROFILE } from '@/data/mockData';
import { useShop } from '@/context/ShopContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { wishlist, cartCount, user, logout } = useShop();

  const ORDER_STATUSES = [
    { label: 'Unpaid', icon: 'credit-card', count: 1 },
    { label: 'To Ship', icon: 'package', count: 2 },
    { label: 'Shipped', icon: 'truck', count: 3 },
    { label: 'To Review', icon: 'message-square', count: 0 },
    { label: 'Returns', icon: 'rotate-ccw', count: 0 },
  ];

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={{ uri: user?.avatar || USER_PROFILE.avatar }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
            <View style={styles.vipBadge}>
              <Ionicons name="sparkles" size={12} color="#D97706" />
              <Text style={styles.vipText}>
                {user?.isLoggedIn ? 'Gold Member' : 'Guest'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.settingsIcon}
            onPress={() => router.push('/(auth)/login')}
            activeOpacity={0.7}
            accessibilityLabel="Switch Account">
            <Feather name="log-in" size={20} color={BrandColors.primary} />
          </TouchableOpacity>
        </View>

        {/* Quick Stats: Wishlist, Cart, Coupons */}
        <View style={styles.statsCard}>
          <TouchableOpacity
            style={styles.statItem}
            onPress={() => router.push('/(tabs)/shop')}
            activeOpacity={0.7}>
            <Text style={styles.statNumber}>{wishlist.length}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <TouchableOpacity
            style={styles.statItem}
            onPress={() => router.push('/cart')}
            activeOpacity={0.7}>
            <Text style={styles.statNumber}>{cartCount}</Text>
            <Text style={styles.statLabel}>In Cart</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Coupons</Text>
          </View>
        </View>

        {/* My Orders Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Orders</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.ordersRow}>
            {ORDER_STATUSES.map((order, i) => (
              <TouchableOpacity key={i} style={styles.orderStatusItem} activeOpacity={0.75}>
                <View style={styles.orderIconWrap}>
                  <Feather name={order.icon as any} size={20} color={BrandColors.heading} />
                  {order.count > 0 && (
                    <View style={styles.orderBadge}>
                      <Text style={styles.orderBadgeText}>{order.count}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.orderLabel}>{order.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Demo Button to Experience Onboarding */}
        <TouchableOpacity
          style={styles.onboardingBanner}
          onPress={() => router.push('/onboarding')}
          activeOpacity={0.88}>
          <View style={styles.onboardingBannerLeft}>
            <Feather name="layers" size={20} color={BrandColors.primary} />
            <View>
              <Text style={styles.bannerTitle}>View Onboarding Screen</Text>
              <Text style={styles.bannerSubtitle}>Experience the initial welcome flow</Text>
            </View>
          </View>
          <Feather name="chevron-right" size={18} color={BrandColors.secondaryText} />
        </TouchableOpacity>

        {/* Account Menu Items */}
        <View style={styles.menuCard}>
          <MenuItem icon="map-pin" title="Shipping Address" subtitle="3 saved addresses" />
          <MenuItem icon="credit-card" title="Payment Methods" subtitle="Visa ending in 4242" />
          <MenuItem icon="shield" title="Security & Privacy" />
          <MenuItem icon="help-circle" title="Help & Customer Service" />
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => {
              logout();
              router.push('/(auth)/login');
            }}
            activeOpacity={0.7}>
            <View style={styles.menuLeft}>
              <View style={[styles.menuIconContainer, { backgroundColor: '#FEE2E2' }]}>
                <Feather name="log-out" size={18} color="#DC2626" />
              </View>
              <View>
                <Text style={[styles.menuTitle, { color: '#DC2626' }]}>Sign Out / Switch Account</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={18} color={BrandColors.secondaryText} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({
  icon,
  title,
  subtitle,
}: {
  icon: any;
  title: string;
  subtitle?: string;
}) {
  return (
    <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
      <View style={styles.menuLeft}>
        <View style={styles.menuIconContainer}>
          <Feather name={icon} size={18} color={BrandColors.heading} />
        </View>
        <View>
          <Text style={styles.menuTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Feather name="chevron-right" size={18} color={BrandColors.secondaryText} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.surfaceGray,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingBottom: Spacing.massive,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    marginTop: Spacing.small,
    ...Shadows.soft,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: BrandColors.lightGray,
  },
  profileInfo: {
    flex: 1,
    marginLeft: Spacing.medium,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  vipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  vipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
  },
  settingsIcon: {
    padding: Spacing.small,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.regular,
    marginTop: Spacing.medium,
    justifyContent: 'space-around',
    alignItems: 'center',
    ...Shadows.soft,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  statLabel: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 3,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: BrandColors.border,
  },
  sectionContainer: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    marginTop: Spacing.medium,
    ...Shadows.soft,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.regular,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  viewAllText: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  ordersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orderStatusItem: {
    alignItems: 'center',
    flex: 1,
  },
  orderIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 6,
  },
  orderBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  orderBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: BrandColors.white,
  },
  orderLabel: {
    fontSize: 11,
    color: BrandColors.heading,
    fontWeight: '500',
  },
  onboardingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.primaryLight,
    padding: Spacing.regular,
    borderRadius: BorderRadius.xl,
    marginTop: Spacing.medium,
  },
  onboardingBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.primaryDark,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
  },
  menuCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.small,
    marginTop: Spacing.medium,
    ...Shadows.soft,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.medium,
    paddingHorizontal: Spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.heading,
  },
  menuSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
});
