import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { EmptyState } from '@/components/EmptyState';

interface Coupon {
  id: string;
  code: string;
  discountType: 'fixed' | 'percent' | 'shipping';
  discountText: string;
  title: string;
  minSpend: string;
  scope: string;
  expiryText: string;
  status: 'available' | 'used' | 'expired';
}

const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'c-1',
    code: 'AVEX10K',
    discountType: 'fixed',
    discountText: 'TSh 10,000 OFF',
    title: 'Welcome Super Voucher',
    minSpend: 'Min. spend TSh 30,000',
    scope: 'Applicable on all products',
    expiryText: 'Expires in 4 days',
    status: 'available',
  },
  {
    id: 'c-2',
    code: 'SALE20',
    discountType: 'percent',
    discountText: '20% OFF',
    title: 'Flash Weekend Special',
    minSpend: 'Min. spend TSh 50,000',
    scope: 'Electronics & Audio gear',
    expiryText: 'Valid until 15 Nov 2026',
    status: 'available',
  },
  {
    id: 'c-3',
    code: 'FREESHIP',
    discountType: 'shipping',
    discountText: 'FREE SHIPPING',
    title: 'Zero Delivery Fee Promo',
    minSpend: 'Min. spend TSh 25,000',
    scope: 'Dar es Salaam & Arusha express',
    expiryText: 'Valid until 30 Nov 2026',
    status: 'available',
  },
  {
    id: 'c-4',
    code: 'WELCOME15',
    discountType: 'percent',
    discountText: '15% OFF',
    title: 'New User First Order Bonus',
    minSpend: 'Min. spend TSh 20,000',
    scope: 'Storewide discount',
    expiryText: 'Used on 01 Nov 2026',
    status: 'used',
  },
  {
    id: 'c-5',
    code: 'OCTOBER5K',
    discountType: 'fixed',
    discountText: 'TSh 5,000 OFF',
    title: 'October Mega Madness',
    minSpend: 'Min. spend TSh 40,000',
    scope: 'All fashion items',
    expiryText: 'Expired on 31 Oct 2026',
    status: 'expired',
  },
];

export default function CouponsScreen() {
  const router = useRouter();
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [activeTab, setActiveTab] = useState<'available' | 'used' | 'expired'>('available');
  const [inputCode, setInputCode] = useState('');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  const handleClaimCode = () => {
    const trimmed = inputCode.trim().toUpperCase();
    if (!trimmed) {
      Alert.alert('Empty Code', 'Please enter a valid voucher or promo code.');
      return;
    }

    const existing = coupons.find((c) => c.code === trimmed);
    if (existing) {
      Alert.alert(
        'Already Added',
        `The coupon "${trimmed}" is already in your wallet (${existing.status}).`
      );
      setInputCode('');
      return;
    }

    // Add new promo voucher
    const newCoupon: Coupon = {
      id: `c-${Date.now()}`,
      code: trimmed,
      discountType: 'fixed',
      discountText: 'TSh 15,000 OFF',
      title: 'Special Partner Voucher',
      minSpend: 'Min. spend TSh 45,000',
      scope: 'Storewide products',
      expiryText: 'Valid for 7 days',
      status: 'available',
    };

    setCoupons((prev) => [newCoupon, ...prev]);
    setInputCode('');
    setActiveTab('available');

    Alert.alert(
      'Voucher Claimed! 🎉',
      `Promo code "${trimmed}" has been successfully added to your voucher wallet!`
    );
  };

  const filteredCoupons = coupons.filter((c) => c.status === activeTab);
  const availableCount = coupons.filter((c) => c.status === 'available').length;
  const usedCount = coupons.filter((c) => c.status === 'used').length;
  const expiredCount = coupons.filter((c) => c.status === 'expired').length;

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

        <Text style={styles.headerTitle}>Coupons & Vouchers</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() =>
            Alert.alert(
              'About Avex Vouchers',
              'Coupons can be applied during checkout to get instant discounts or free shipping on your orders. Only one voucher code can be applied per order.'
            )
          }
          activeOpacity={0.7}>
          <Feather name="help-circle" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
      </View>

      {/* Promo Code Input Bar */}
      <View style={styles.claimSection}>
        <View style={styles.inputWrapper}>
          <Feather name="tag" size={16} color={BrandColors.secondaryText} style={{ marginLeft: 12 }} />
          <TextInput
            style={styles.input}
            placeholder="Enter promo code (e.g. AVEX10K)"
            placeholderTextColor="#9E9EA7"
            value={inputCode}
            onChangeText={setInputCode}
            autoCapitalize="characters"
          />
        </View>
        <TouchableOpacity
          style={[styles.claimButton, !inputCode.trim() && styles.claimButtonDisabled]}
          onPress={handleClaimCode}
          disabled={!inputCode.trim()}
          activeOpacity={0.85}>
          <Text style={styles.claimButtonText}>Claim</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'available' && styles.tabBtnActive]}
          onPress={() => setActiveTab('available')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'available' && styles.tabBtnTextActive,
            ]}>
            Available ({availableCount})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'used' && styles.tabBtnActive]}
          onPress={() => setActiveTab('used')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'used' && styles.tabBtnTextActive,
            ]}>
            Used ({usedCount})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'expired' && styles.tabBtnActive]}
          onPress={() => setActiveTab('expired')}>
          <Text
            style={[
              styles.tabBtnText,
              activeTab === 'expired' && styles.tabBtnTextActive,
            ]}>
            Expired ({expiredCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Coupons List */}
      {filteredCoupons.length === 0 ? (
        <EmptyState
          icon="tag"
          title={`No ${activeTab} vouchers`}
          subtitle={
            activeTab === 'available'
              ? 'You do not have any available coupons right now. Enter a promo code above to claim exclusive discounts!'
              : `You have no ${activeTab} vouchers in your account history.`
          }
          actionText={activeTab === 'available' ? 'Explore Shop Deals' : undefined}
          onAction={activeTab === 'available' ? () => router.push('/(tabs)/shop') : undefined}
          containerStyle={{ flex: 1 }}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {filteredCoupons.map((coupon) => {
            const isAvailable = coupon.status === 'available';

            return (
              <View
                key={coupon.id}
                style={[styles.ticketCard, !isAvailable && styles.ticketCardInactive]}>
                {/* Left Ticket Notch */}
                <View style={styles.leftNotch} />
                {/* Right Ticket Notch */}
                <View style={styles.rightNotch} />

                {/* Left colored stripe */}
                <View
                  style={[
                    styles.ticketStripe,
                    isAvailable ? { backgroundColor: BrandColors.primary } : { backgroundColor: '#A0A0A0' },
                  ]}
                />

                <View style={styles.ticketContent}>
                  <View style={styles.ticketHeader}>
                    <View style={styles.discountBadge}>
                      <Text
                        style={[
                          styles.discountText,
                          isAvailable ? { color: BrandColors.primary } : { color: '#767676' },
                        ]}>
                        {coupon.discountText}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={[
                        styles.codeTag,
                        isAvailable ? { backgroundColor: '#FFF2EB' } : { backgroundColor: '#ECECEC' },
                      ]}
                      onPress={() =>
                        Alert.alert('Code Copied! 📋', `Promo code "${coupon.code}" copied to clipboard.`)
                      }
                      activeOpacity={0.7}>
                      <Text
                        style={[
                          styles.codeTagText,
                          isAvailable ? { color: BrandColors.primary } : { color: '#767676' },
                        ]}>
                        {coupon.code}
                      </Text>
                      <Feather
                        name="copy"
                        size={10}
                        color={isAvailable ? BrandColors.primary : '#767676'}
                        style={{ marginLeft: 4 }}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.ticketTitle}>{coupon.title}</Text>
                  <Text style={styles.ticketSubtitle}>{coupon.minSpend} • {coupon.scope}</Text>

                  {/* Dashed Separator */}
                  <View style={styles.dashedDivider} />

                  <View style={styles.ticketFooter}>
                    <View style={styles.expiryRow}>
                      <Feather
                        name="clock"
                        size={12}
                        color={isAvailable ? '#EA580C' : '#9E9EA7'}
                      />
                      <Text
                        style={[
                          styles.expiryText,
                          isAvailable ? { color: '#EA580C' } : { color: '#9E9EA7' },
                        ]}>
                        {coupon.expiryText}
                      </Text>
                    </View>

                    {isAvailable ? (
                      <TouchableOpacity
                        style={styles.useNowBtn}
                        onPress={() => router.push('/(tabs)/shop')}
                        activeOpacity={0.85}>
                        <Text style={styles.useNowBtnText}>Use Now</Text>
                        <Feather name="arrow-right" size={13} color={BrandColors.white} />
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.usedBadge}>
                        <Text style={styles.usedBadgeText}>
                          {coupon.status === 'used' ? 'Redeemed' : 'Expired'}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  helpButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  claimSection: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    gap: 10,
    backgroundColor: '#FAFAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: '#ECECEC',
    borderRadius: BorderRadius.lg,
    height: 46,
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.heading,
  },
  claimButton: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 18,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  claimButtonDisabled: {
    backgroundColor: '#D1D1D6',
  },
  claimButtonText: {
    color: BrandColors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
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
    gap: 14,
  },
  ticketCard: {
    position: 'relative',
    flexDirection: 'row',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.card,
  },
  ticketCardInactive: {
    opacity: 0.65,
  },
  ticketStripe: {
    width: 6,
  },
  leftNotch: {
    position: 'absolute',
    left: -10,
    top: '50%',
    marginTop: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BrandColors.white,
    zIndex: 10,
    borderRightWidth: 1,
    borderRightColor: '#ECECEC',
  },
  rightNotch: {
    position: 'absolute',
    right: -10,
    top: '50%',
    marginTop: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BrandColors.white,
    zIndex: 10,
    borderLeftWidth: 1,
    borderLeftColor: '#ECECEC',
  },
  ticketContent: {
    flex: 1,
    padding: Spacing.medium,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  discountBadge: {},
  discountText: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  codeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  codeTagText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  ticketTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  ticketSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  dashedDivider: {
    height: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2EA',
    borderStyle: 'dashed',
    marginVertical: 12,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  expiryText: {
    fontSize: 11,
    fontWeight: '600',
  },
  useNowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  useNowBtnText: {
    color: BrandColors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  usedBadge: {
    backgroundColor: '#EAEAEF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  usedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#767676',
  },
});
