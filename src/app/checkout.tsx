import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  Alert,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';
import { formatTSh } from '@/data/mockData';
import { useSafeBack } from '@/hooks/useSafeBack';

interface PaymentMethodOption {
  id: string;
  name: string;
  subtitle: string;
  badgeType: 'wallet' | 'cash' | 'card' | 'mpesa' | 'tigo' | 'airtel';
  brandColor: string;
  brandText?: string;
}

const PAYMENT_OPTIONS: PaymentMethodOption[] = [
  {
    id: 'wallet',
    name: 'Avex Wallet Balance',
    subtitle: 'Available: TSh 45,000 (Instant 1-Click)',
    badgeType: 'wallet',
    brandColor: '#FF5500',
    brandText: 'AVX',
  },
  {
    id: 'cash',
    name: 'Cash on Delivery',
    subtitle: 'Pay with cash at your doorstep',
    badgeType: 'cash',
    brandColor: '#059669',
    brandText: '💵',
  },
  {
    id: 'card',
    name: '**** **** **** 3938',
    subtitle: 'Expires 12/26 • CRDB Visa',
    badgeType: 'card',
    brandColor: '#1A1F71',
    brandText: 'VISA',
  },
  {
    id: 'mpesa',
    name: 'Vodacom M-Pesa',
    subtitle: '+255 754 ••• 456',
    badgeType: 'mpesa',
    brandColor: '#E11900',
    brandText: 'M',
  },
  {
    id: 'tigo',
    name: 'Tigo Pesa',
    subtitle: '+255 714 ••• 789',
    badgeType: 'tigo',
    brandColor: '#00377B',
    brandText: 'T',
  },
  {
    id: 'airtel',
    name: 'Airtel Money',
    subtitle: '+255 784 ••• 123',
    badgeType: 'airtel',
    brandColor: '#E30613',
    brandText: 'A',
  },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/cart');
  const { cart, cartTotal, selectedAddress, placeOrder } = useShop();

  const [deliveryType, setDeliveryType] = useState<'standard' | 'priority'>('standard');
  const [selectedPaymentId, setSelectedPaymentId] = useState('card');
  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const [walletBalance, setWalletBalance] = useState(45000);

  const [voucherCode, setVoucherCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [isItemsExpanded, setIsItemsExpanded] = useState(false);

  const shippingFee = deliveryType === 'priority' ? 5000 : 0;
  const finalTotal = Math.max(0, cartTotal + shippingFee - appliedDiscount);

  const selectedPayment =
    PAYMENT_OPTIONS.find((p) => p.id === selectedPaymentId) || PAYMENT_OPTIONS[2];

  const handleApplyVoucher = (codeToApply?: string) => {
    const code = (codeToApply || voucherCode).trim().toUpperCase();
    if (!code) return;

    if (code === 'AVEX10K' || code === 'WELCOME') {
      const discount = Math.min(10000, Math.round(cartTotal * 0.4));
      setAppliedDiscount(discount);
      setAppliedCode(code);
      setVoucherCode(code);
      Alert.alert('Voucher Applied! 🎉', `You saved ${formatTSh(discount)} with voucher ${code}.`);
    } else if (code === 'SALE20') {
      const discount = Math.round(cartTotal * 0.2);
      setAppliedDiscount(discount);
      setAppliedCode(code);
      setVoucherCode(code);
      Alert.alert('Voucher Applied! 🎉', `20% discount applied: ${formatTSh(discount)} off.`);
    } else {
      Alert.alert('Invalid Code', 'The voucher code is invalid or expired. Try "AVEX10K" or "SALE20".');
    }
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      Alert.alert(
        'Delivery Address Required',
        'Please add or select a delivery destination before completing checkout.',
        [
          {
            text: 'Add Address',
            onPress: () =>
              router.push({
                pathname: '/address/add',
                params: { fromCheckout: 'true' },
              }),
          },
        ]
      );
      return;
    }

    if (cart.length === 0) {
      Alert.alert('Cart is Empty', 'Please add items to your cart before proceeding to checkout.');
      router.replace('/(tabs)/shop');
      return;
    }

    setIsPlacingOrder(true);

    setTimeout(() => {
      const newOrder = placeOrder({
        address: selectedAddress,
        paymentMethod: selectedPayment.name,
        shippingFee,
        discount: appliedDiscount,
      });

      setIsPlacingOrder(false);

      router.replace({
        pathname: '/order-success',
        params: {
          orderId: newOrder.id,
          total: newOrder.total.toString(),
          deliveryDate: newOrder.estimatedDelivery,
        },
      });
    }, 1300);
  };

  const handleAddWalletMoney = () => {
    if (Alert.prompt) {
      Alert.prompt(
        'Top Up Avex Wallet',
        'Enter amount in TSh to top up directly via M-Pesa or Card:',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Top Up',
            onPress: (val) => {
              const num = parseInt(val || '0', 10);
              if (num > 0) {
                setWalletBalance((prev) => prev + num);
                Alert.alert('Wallet Topped Up! 💳', `${formatTSh(num)} added to your Avex Wallet.`);
              }
            },
          },
        ],
        'plain-text',
        '20000'
      );
    } else {
      setWalletBalance((prev) => prev + 25000);
      Alert.alert('Wallet Topped Up! 💳', 'TSh 25,000 added to your Avex Wallet via M-Pesa.');
    }
  };

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      {/* Top Header - Matching Mockup Screen 1 */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerCircleBtn}
          onPress={goBack}
          activeOpacity={0.8}
          accessibilityLabel="Go back">
          <Feather name="chevron-left" size={22} color={BrandColors.heading} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Booking Confirmation</Text>

        <TouchableOpacity
          style={styles.headerCircleBtn}
          onPress={() =>
            Alert.alert(
              'Checkout Options',
              'Need help with your booking? Contact Avex 24/7 Priority Support at +255 754 892 100.'
            )
          }
          activeOpacity={0.8}
          accessibilityLabel="Options">
          <Feather name="more-vertical" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* CARD 1: Price Breakdown Summary - Exact Match to Screen 1 in Mockup */}
        <View style={styles.whiteCard}>
          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Base Fare (Items Subtotal)</Text>
            <Text style={styles.fareValue}>{formatTSh(cartTotal)}</Text>
          </View>

          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Delivery Fee (Avex Express)</Text>
            <Text style={[styles.fareValue, shippingFee === 0 && styles.freeText]}>
              {shippingFee === 0 ? 'Free' : formatTSh(shippingFee)}
            </Text>
          </View>

          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Service & Protection Fee</Text>
            <Text style={styles.fareValue}>Free</Text>
          </View>

          {appliedDiscount > 0 && (
            <View style={styles.fareRow}>
              <Text style={[styles.fareLabel, { color: BrandColors.primary }]}>
                Voucher Discount ({appliedCode})
              </Text>
              <Text style={[styles.fareValue, { color: BrandColors.primary }]}>
                -{formatTSh(appliedDiscount)}
              </Text>
            </View>
          )}

          <View style={styles.cardDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatTSh(finalTotal)}</Text>
          </View>
        </View>

        {/* CARD 2: Selected Payment Method Card - Matching Screen 1 in Mockup */}
        <View style={styles.whiteCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardSectionTitle}>Payment Method</Text>
            <TouchableOpacity
              onPress={() => setIsPaymentModalVisible(true)}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.changeActionText}>Change</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.selectedPaymentBox}
            onPress={() => setIsPaymentModalVisible(true)}
            activeOpacity={0.85}>
            <View style={styles.paymentLeftInfo}>
              {selectedPayment.badgeType === 'card' && (
                <View style={[styles.brandBadgeSquare, { backgroundColor: '#1A1F71' }]}>
                  <Text style={styles.brandBadgeSquareText}>VISA</Text>
                </View>
              )}
              {selectedPayment.badgeType === 'wallet' && (
                <View style={[styles.brandBadgeSquare, { backgroundColor: BrandColors.primary }]}>
                  <Ionicons name="wallet" size={16} color={BrandColors.white} />
                </View>
              )}
              {selectedPayment.badgeType === 'cash' && (
                <View style={[styles.brandBadgeSquare, { backgroundColor: '#ECFDF5' }]}>
                  <Text style={{ fontSize: 16 }}>💵</Text>
                </View>
              )}
              {selectedPayment.badgeType === 'mpesa' && (
                <View style={[styles.brandBadgeSquare, { backgroundColor: '#E11900' }]}>
                  <Text style={styles.brandBadgeSquareText}>M</Text>
                </View>
              )}
              {selectedPayment.badgeType === 'tigo' && (
                <View style={[styles.brandBadgeSquare, { backgroundColor: '#00377B' }]}>
                  <Text style={styles.brandBadgeSquareText}>T</Text>
                </View>
              )}
              {selectedPayment.badgeType === 'airtel' && (
                <View style={[styles.brandBadgeSquare, { backgroundColor: '#E30613' }]}>
                  <Text style={styles.brandBadgeSquareText}>A</Text>
                </View>
              )}

              <View style={styles.paymentNameCol}>
                <Text style={styles.selectedPaymentTitle}>{selectedPayment.name}</Text>
                <Text style={styles.selectedPaymentSubtitle}>{selectedPayment.subtitle}</Text>
              </View>
            </View>

            {/* Orange circular checkmark badge from mockup */}
            <View style={styles.checkPillBadge}>
              <Ionicons name="checkmark" size={14} color={BrandColors.white} />
            </View>
          </TouchableOpacity>
        </View>

        {/* CARD 3: Trip Details / Delivery Route Card - Matching Screen 1 in Mockup */}
        <View style={styles.whiteCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardSectionTitle}>Trip Details</Text>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/address/index',
                  params: { fromCheckout: 'true' },
                })
              }
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.changeActionText}>
                {selectedAddress ? 'Change' : '+ Add Address'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Route Graphic: Origin -> Vertical Line -> Destination */}
          <View style={styles.routeContainer}>
            {/* Origin row */}
            <View style={styles.routeRow}>
              <View style={styles.originCircleRing}>
                <View style={styles.originCircleCore} />
              </View>
              <View style={styles.routeTextGroup}>
                <Text style={styles.routePointTitle}>Avex Central Logistics Hub</Text>
                <Text style={styles.routePointSubtitle}>Mwenge Industrial Area, Dar es Salaam</Text>
              </View>
              <Text style={styles.routeTimeText}>10:30 AM</Text>
            </View>

            {/* Connecting Vertical Line */}
            <View style={styles.routeConnectingLineWrapper}>
              <View style={styles.routeConnectingLine} />
            </View>

            {/* Destination row */}
            <View style={styles.routeRow}>
              <View style={styles.destinationCircleSolid}>
                <View style={styles.destinationInnerDot} />
              </View>
              <View style={styles.routeTextGroup}>
                <Text style={styles.routePointTitle}>
                  {selectedAddress ? selectedAddress.fullName : 'Select Delivery Address'}
                </Text>
                <Text style={styles.routePointSubtitle} numberOfLines={2}>
                  {selectedAddress
                    ? `${selectedAddress.street}, ${selectedAddress.district}, ${selectedAddress.region}`
                    : 'Tap "Add Address" above to specify your destination'}
                </Text>
              </View>
              <Text style={styles.routeTimeText}>11:45 AM</Text>
            </View>
          </View>

          {/* Distance & Time Pill below route */}
          <View style={styles.tripMetaRow}>
            <View style={styles.tripMetaPill}>
              <Ionicons name="navigate-outline" size={13} color={BrandColors.secondaryText} />
              <Text style={styles.tripMetaText}>5.2 km • Est. 25-35 mins</Text>
            </View>
            <TouchableOpacity
              style={styles.tripSpeedPill}
              onPress={() =>
                setDeliveryType((prev) => (prev === 'standard' ? 'priority' : 'standard'))
              }
              activeOpacity={0.75}>
              <Feather
                name="truck"
                size={13}
                color={deliveryType === 'priority' ? BrandColors.primary : '#10B981'}
              />
              <Text style={styles.tripSpeedText}>
                {deliveryType === 'priority' ? 'Priority (TSh 5k)' : 'Avex Express (Free)'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* CARD 4: Order Items Collapsible & Voucher Bar */}
        <View style={styles.whiteCard}>
          <TouchableOpacity
            style={styles.collapsibleItemsRow}
            onPress={() => setIsItemsExpanded(!isItemsExpanded)}
            activeOpacity={0.8}>
            <View style={styles.itemsLeftRow}>
              <Feather name="package" size={17} color={BrandColors.primary} />
              <Text style={styles.cardSectionTitle}>
                Order Items ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})
              </Text>
            </View>
            <Feather
              name={isItemsExpanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={BrandColors.secondaryText}
            />
          </TouchableOpacity>

          {isItemsExpanded ? (
            <View style={styles.itemsExpandedList}>
              {cart.map((item, idx) => (
                <View
                  key={`${item.product.id}-${item.size}-${item.color}-${idx}`}
                  style={styles.itemDetailRow}>
                  <Image source={{ uri: item.product.image }} style={styles.itemThumbImg} />
                  <View style={styles.itemMetaCol}>
                    <Text style={styles.itemTitleText} numberOfLines={1}>
                      {item.product.name}
                    </Text>
                    <Text style={styles.itemVariantText}>
                      Size: {item.size} • Qty: {item.quantity}
                    </Text>
                    <Text style={styles.itemPriceText}>
                      {formatTSh(item.product.price * item.quantity)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbsScrollContainer}>
              {cart.map((item, idx) => (
                <View key={`thumb-${idx}`} style={styles.thumbWrapper}>
                  <Image source={{ uri: item.product.image }} style={styles.thumbImg} />
                  {item.quantity > 1 && (
                    <View style={styles.thumbQtyBadge}>
                      <Text style={styles.thumbQtyText}>{item.quantity}</Text>
                    </View>
                  )}
                </View>
              ))}
            </ScrollView>
          )}

          {/* Voucher promo input */}
          <View style={styles.voucherContainer}>
            <View style={styles.voucherInputWrap}>
              <Feather name="tag" size={15} color={BrandColors.secondaryText} style={{ marginLeft: 12 }} />
              <TextInput
                style={styles.voucherInput}
                placeholder="Promo code (e.g. AVEX10K)"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="characters"
                value={voucherCode}
                onChangeText={setVoucherCode}
              />
            </View>
            <TouchableOpacity
              style={[styles.applyBtn, !voucherCode.trim() && styles.applyBtnDisabled]}
              onPress={() => handleApplyVoucher()}
              disabled={!voucherCode.trim()}
              activeOpacity={0.85}>
              <Text style={styles.applyBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>

          {/* Quick voucher chip presets */}
          {!appliedCode && (
            <View style={styles.chipsRow}>
              <TouchableOpacity
                style={styles.presetChip}
                onPress={() => handleApplyVoucher('AVEX10K')}>
                <Text style={styles.presetChipText}>+ AVEX10K (TSh 10,000 Off)</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.presetChip}
                onPress={() => handleApplyVoucher('SALE20')}>
                <Text style={styles.presetChipText}>+ SALE20 (20% Off)</Text>
              </TouchableOpacity>
            </View>
          )}

          {appliedCode ? (
            <View style={styles.appliedBanner}>
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text style={styles.appliedBannerText}>
                Promo code &quot;{appliedCode}&quot; active: {formatTSh(appliedDiscount)} discount applied
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* FIXED BOTTOM ACTION BAR - Matching Mockup Screen 1 & Screen 2 */}
      <View style={styles.fixedBottomBar}>
        <TouchableOpacity
          style={[styles.payNowMainBtn, isPlacingOrder && styles.payNowMainBtnDisabled]}
          onPress={handlePlaceOrder}
          disabled={isPlacingOrder}
          activeOpacity={0.88}>
          {isPlacingOrder ? (
            <View style={styles.btnContentRow}>
              <ActivityIndicator size="small" color={BrandColors.white} />
              <Text style={styles.payNowBtnText}>Processing Payment...</Text>
            </View>
          ) : (
            <View style={styles.btnContentRow}>
              <Text style={styles.payNowBtnText}>Pay Now</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ======================================================== */}
      {/* SCREEN 2: PAYMENT METHOD MODAL - Exact Match to Mockup */}
      {/* ======================================================== */}
      <Modal
        visible={isPaymentModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsPaymentModalVisible(false)}>
        <SafeAreaView edges={['top', 'bottom']} style={styles.modalSafeContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.headerCircleBtn}
              onPress={() => setIsPaymentModalVisible(false)}
              activeOpacity={0.8}
              accessibilityLabel="Back">
              <Feather name="chevron-left" size={22} color={BrandColors.heading} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Payment Method</Text>

            <TouchableOpacity
              style={styles.headerCircleBtn}
              onPress={() =>
                Alert.alert(
                  'Payment Security',
                  'All transactions on Avex are encrypted with 256-bit bank-grade SSL security.'
                )
              }
              activeOpacity={0.8}>
              <Feather name="more-vertical" size={20} color={BrandColors.heading} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.modalScrollContent}>
            {/* FEATURE HERO CARD: Avex Digital Wallet Card - Matching Screen 2 */}
            <LinearGradient
              colors={['#FF6B00', '#FF3D00', '#D93800']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.walletHeroCard}>
              {/* Card Header */}
              <View style={styles.walletCardHeader}>
                <View style={styles.walletTitleRow}>
                  <Text style={styles.walletCardTitle}>Avex Wallet Balance</Text>
                  <TouchableOpacity
                    onPress={() => setIsBalanceVisible(!isBalanceVisible)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Ionicons
                      name={isBalanceVisible ? 'eye-outline' : 'eye-off-outline'}
                      size={18}
                      color="rgba(255, 255, 255, 0.9)"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Big Balance Amount with Dollar/Coin watermark on right */}
              <View style={styles.walletAmountRow}>
                <Text style={styles.walletBigAmount}>
                  {isBalanceVisible ? formatTSh(walletBalance) : 'TSh ••••••••'}
                </Text>

                {/* Golden coin icon on the right */}
                <View style={styles.goldCoinGraphic}>
                  <Text style={styles.goldCoinSymbol}>$</Text>
                </View>
              </View>

              {/* Add Money Button */}
              <TouchableOpacity
                style={styles.addMoneyPillBtn}
                onPress={handleAddWalletMoney}
                activeOpacity={0.88}>
                <Text style={styles.addMoneyText}>Add Money</Text>
              </TouchableOpacity>

              {/* Bottom 100% Secure Payments Badge */}
              <View style={styles.secureCardFooter}>
                <Ionicons name="checkmark-circle" size={14} color="#A7F3D0" />
                <Text style={styles.secureCardFooterText}>100% Secure Payments</Text>
              </View>
            </LinearGradient>

            {/* Pagination indicator dots below wallet card - exactly like mockup */}
            <View style={styles.paginationDotsRow}>
              <View style={[styles.pageDot, styles.pageDotActive]} />
              <View style={styles.pageDot} />
              <View style={styles.pageDot} />
            </View>

            {/* PAYMENT METHODS LIST - Exactly matching Screen 2 */}
            <View style={styles.optionsList}>
              {PAYMENT_OPTIONS.map((opt) => {
                const isSelected = selectedPaymentId === opt.id;

                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.paymentOptionCard, isSelected && styles.paymentOptionCardSelected]}
                    onPress={() => setSelectedPaymentId(opt.id)}
                    activeOpacity={0.85}>
                    <View style={styles.optLeftRow}>
                      {/* Brand Logo badge */}
                      {opt.badgeType === 'cash' && (
                        <View style={[styles.optBadgeBox, { backgroundColor: '#E6F9F0' }]}>
                          <Text style={{ fontSize: 18 }}>💵</Text>
                        </View>
                      )}
                      {opt.badgeType === 'card' && (
                        <View style={[styles.optBadgeBox, { backgroundColor: '#1A1F71' }]}>
                          <Text style={styles.visaBadgeText}>VISA</Text>
                        </View>
                      )}
                      {opt.badgeType === 'wallet' && (
                        <View style={[styles.optBadgeBox, { backgroundColor: '#FFF2EB' }]}>
                          <Ionicons name="wallet" size={18} color={BrandColors.primary} />
                        </View>
                      )}
                      {opt.badgeType === 'mpesa' && (
                        <View style={[styles.optBadgeBox, { backgroundColor: '#E11900' }]}>
                          <Text style={styles.telcoBadgeText}>M</Text>
                        </View>
                      )}
                      {opt.badgeType === 'tigo' && (
                        <View style={[styles.optBadgeBox, { backgroundColor: '#00377B' }]}>
                          <Text style={styles.telcoBadgeText}>T</Text>
                        </View>
                      )}
                      {opt.badgeType === 'airtel' && (
                        <View style={[styles.optBadgeBox, { backgroundColor: '#E30613' }]}>
                          <Text style={styles.telcoBadgeText}>A</Text>
                        </View>
                      )}

                      <View style={styles.optTextCol}>
                        <Text style={styles.optTitle}>{opt.name}</Text>
                        <Text style={styles.optSubtitle}>{opt.subtitle}</Text>
                      </View>
                    </View>

                    {/* Concentric Gold/Orange Radio Circle on right - Matching mockup */}
                    <View
                      style={[
                        styles.concentricRadioOuter,
                        isSelected && styles.concentricRadioOuterSelected,
                      ]}>
                      {isSelected && <View style={styles.concentricRadioInner} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          {/* Modal Bottom Button: "Pay Now" / "Confirm Payment" */}
          <View style={styles.fixedBottomBar}>
            <TouchableOpacity
              style={styles.payNowMainBtn}
              onPress={() => setIsPaymentModalVisible(false)}
              activeOpacity={0.88}>
              <Text style={styles.payNowBtnText}>Pay Now</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    backgroundColor: '#F5F5F7',
  },
  headerCircleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BrandColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.soft,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
    paddingBottom: 110,
    gap: 14,
  },
  whiteCard: {
    backgroundColor: BrandColors.white,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#ECECEF',
    ...Shadows.soft,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  fareLabel: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  fareValue: {
    fontSize: 14,
    color: BrandColors.heading,
    fontWeight: '700',
  },
  freeText: {
    color: '#10B981',
    fontWeight: '800',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F0F0F4',
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 2,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '900',
    color: BrandColors.primary,
    letterSpacing: -0.3,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardSectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  changeActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  selectedPaymentBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAFAFC',
    borderRadius: BorderRadius.lg,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  paymentLeftInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  brandBadgeSquare: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandBadgeSquareText: {
    color: BrandColors.white,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  paymentNameCol: {
    flex: 1,
  },
  selectedPaymentTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  selectedPaymentSubtitle: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  checkPillBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  routeContainer: {
    marginTop: 4,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  originCircleRing: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2.5,
    borderColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    backgroundColor: BrandColors.white,
  },
  originCircleCore: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F59E0B',
  },
  routeConnectingLineWrapper: {
    marginLeft: 7,
    height: 26,
    justifyContent: 'center',
  },
  routeConnectingLine: {
    width: 2,
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  destinationCircleSolid: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  destinationInnerDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: BrandColors.white,
  },
  routeTextGroup: {
    flex: 1,
  },
  routePointTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  routePointSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 1,
    lineHeight: 16,
  },
  routeTimeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  tripMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F4',
  },
  tripMetaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  tripMetaText: {
    fontSize: 12,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
  tripSpeedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  tripSpeedText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  collapsibleItemsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  itemsLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  thumbsScrollContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
    marginBottom: 4,
  },
  thumbWrapper: {
    position: 'relative',
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    backgroundColor: '#EFEFF2',
  },
  thumbImg: {
    width: '100%',
    height: '100%',
  },
  thumbQtyBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: BrandColors.primary,
    borderRadius: 7,
    minWidth: 14,
    height: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  thumbQtyText: {
    color: BrandColors.white,
    fontSize: 9,
    fontWeight: '800',
  },
  itemsExpandedList: {
    marginTop: 12,
    gap: 10,
  },
  itemDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  itemThumbImg: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#EFEFF2',
  },
  itemMetaCol: {
    flex: 1,
  },
  itemTitleText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  itemVariantText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    marginTop: 1,
  },
  itemPriceText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: BrandColors.heading,
    marginTop: 2,
  },
  voucherContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  voucherInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFC',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: '#ECECEF',
    height: 46,
  },
  voucherInput: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.heading,
  },
  applyBtn: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 18,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnDisabled: {
    backgroundColor: '#D1D5DB',
  },
  applyBtnText: {
    color: BrandColors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  presetChip: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#FFD9C6',
  },
  presetChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  appliedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BorderRadius.md,
    marginTop: 10,
  },
  appliedBannerText: {
    fontSize: 12,
    color: '#065F46',
    fontWeight: '600',
  },
  fixedBottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: BrandColors.white,
    paddingHorizontal: Spacing.regular,
    paddingTop: 12,
    paddingBottom: Spacing.large,
    borderTopWidth: 1,
    borderTopColor: '#EDEDF2',
    ...Shadows.card,
  },
  payNowMainBtn: {
    backgroundColor: BrandColors.primary,
    height: 52,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  payNowMainBtnDisabled: {
    opacity: 0.7,
  },
  btnContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  payNowBtnText: {
    color: BrandColors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  /* MODAL STYLES (SCREEN 2) */
  modalSafeContainer: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
  },
  modalScrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
    paddingBottom: 110,
  },
  walletHeroCard: {
    borderRadius: 24,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.primaryBtn,
  },
  walletCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  walletTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  walletCardTitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 13,
    fontWeight: '600',
  },
  walletAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  walletBigAmount: {
    fontSize: 28,
    fontWeight: '900',
    color: BrandColors.white,
    letterSpacing: -0.5,
  },
  goldCoinGraphic: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FBBF24',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  goldCoinSymbol: {
    fontSize: 32,
    fontWeight: '900',
    color: '#92400E',
  },
  addMoneyPillBtn: {
    backgroundColor: BrandColors.white,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginTop: 2,
    marginBottom: 14,
  },
  addMoneyText: {
    color: BrandColors.heading,
    fontSize: 12,
    fontWeight: '800',
  },
  secureCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingTop: 8,
  },
  secureCardFooterText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
    fontWeight: '600',
  },
  paginationDotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    marginBottom: 16,
  },
  pageDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
  },
  pageDotActive: {
    width: 14,
    borderRadius: 3,
    backgroundColor: '#F59E0B',
  },
  optionsList: {
    gap: 12,
  },
  paymentOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#ECECEF',
    ...Shadows.soft,
  },
  paymentOptionCardSelected: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFFBF9',
  },
  optLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  optBadgeBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  visaBadgeText: {
    color: BrandColors.white,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  telcoBadgeText: {
    color: BrandColors.white,
    fontWeight: '900',
    fontSize: 16,
  },
  optTextCol: {
    flex: 1,
  },
  optTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  optSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  concentricRadioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  concentricRadioOuterSelected: {
    borderColor: '#F59E0B',
  },
  concentricRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F59E0B',
  },
});
