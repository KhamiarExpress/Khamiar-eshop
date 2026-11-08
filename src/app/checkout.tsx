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
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';
import { formatTSh } from '@/data/mockData';
import { useSafeBack } from '@/hooks/useSafeBack';

const PAYMENT_METHODS = [
  {
    id: 'mpesa',
    name: 'Vodacom M-Pesa',
    subtitle: 'Pay instantly via +255 754 ••• 456',
    brandColor: '#E11900',
    brandLetter: 'M',
    type: 'mobile',
  },
  {
    id: 'tigopesa',
    name: 'Tigo Pesa',
    subtitle: 'Direct mobile wallet push',
    brandColor: '#00377B',
    brandLetter: 'T',
    type: 'mobile',
  },
  {
    id: 'airtel',
    name: 'Airtel Money',
    subtitle: 'Instant mobile payment',
    brandColor: '#E30613',
    brandLetter: 'A',
    type: 'mobile',
  },
  {
    id: 'card',
    name: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard & CRDB SimBanking',
    brandColor: '#1A1F71',
    brandLetter: 'VISA',
    type: 'card',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    subtitle: 'Pay when rider arrives at your doorstep',
    brandColor: '#059669',
    brandLetter: '💵',
    type: 'cash',
  },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/cart');
  const { cart, cartTotal, selectedAddress, placeOrder } = useShop();

  const [deliveryType, setDeliveryType] = useState<'standard' | 'priority'>('standard');
  const [selectedPayment, setSelectedPayment] = useState('mpesa');
  const [voucherCode, setVoucherCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [isItemsExpanded, setIsItemsExpanded] = useState(false);

  const shippingFee = deliveryType === 'priority' ? 5000 : 0;
  const finalTotal = Math.max(0, cartTotal + shippingFee - appliedDiscount);

  const handleApplyVoucher = () => {
    const code = voucherCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'AVEX10K' || code === 'WELCOME') {
      const discount = Math.min(10000, cartTotal * 0.5);
      setAppliedDiscount(discount);
      setAppliedCode(code);
      Alert.alert('Voucher Applied! 🎉', `You saved ${formatTSh(discount)} with voucher ${code}.`);
    } else if (code === 'SALE20') {
      const discount = Math.round(cartTotal * 0.2);
      setAppliedDiscount(discount);
      setAppliedCode(code);
      Alert.alert('Voucher Applied! 🎉', `20% discount applied: ${formatTSh(discount)} off.`);
    } else {
      Alert.alert('Invalid Code', 'The voucher code you entered is invalid or expired. Try "AVEX10K" or "SALE20".');
    }
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      Alert.alert(
        'Address Required',
        'Please add or select a delivery address before placing your order.',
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
      Alert.alert('Empty Cart', 'Your cart is empty. Please add items before checking out.');
      router.replace('/(tabs)/shop');
      return;
    }

    setIsPlacingOrder(true);

    const paymentMethodObj = PAYMENT_METHODS.find((p) => p.id === selectedPayment);
    const paymentMethodName = paymentMethodObj ? paymentMethodObj.name : 'M-Pesa';

    setTimeout(() => {
      const newOrder = placeOrder({
        address: selectedAddress,
        paymentMethod: paymentMethodName,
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
    }, 1400);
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

        <Text style={styles.headerTitle}>Order Checkout</Text>

        <View style={styles.secureBadge}>
          <Feather name="lock" size={13} color={BrandColors.success} />
          <Text style={styles.secureText}>Secure</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Section 1: Delivery Address */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="location-sharp" size={17} color={BrandColors.primary} />
              <Text style={styles.sectionTitle}>Shipping Address</Text>
            </View>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/address/index',
                  params: { fromCheckout: 'true' },
                })
              }
              activeOpacity={0.7}>
              <Text style={styles.changeActionText}>Change</Text>
            </TouchableOpacity>
          </View>

          {selectedAddress ? (
            <View style={styles.addressBox}>
              <View style={styles.addressNameRow}>
                <Text style={styles.addressName}>{selectedAddress.fullName}</Text>
                <Text style={styles.addressPhone}>• {selectedAddress.phoneNumber}</Text>
              </View>
              <Text style={styles.addressDetailText}>
                {selectedAddress.street}, {selectedAddress.district}, {selectedAddress.region}
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.noAddressBtn}
              onPress={() =>
                router.push({
                  pathname: '/address/add',
                  params: { fromCheckout: 'true' },
                })
              }
              activeOpacity={0.8}>
              <Feather name="plus-circle" size={18} color={BrandColors.primary} />
              <Text style={styles.noAddressText}>Add Delivery Address</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Section 2: Delivery Speed */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Delivery Method</Text>

          <TouchableOpacity
            style={[
              styles.deliveryOption,
              deliveryType === 'standard' && styles.deliveryOptionActive,
            ]}
            onPress={() => setDeliveryType('standard')}
            activeOpacity={0.85}>
            <View style={styles.deliveryLeft}>
              <View
                style={[
                  styles.radioDot,
                  deliveryType === 'standard' && styles.radioDotActive,
                ]}>
                {deliveryType === 'standard' && <View style={styles.radioDotInner} />}
              </View>
              <View>
                <Text style={styles.deliveryName}>Avex Express Delivery</Text>
                <Text style={styles.deliveryTime}>Estimated 3-5 business days</Text>
              </View>
            </View>
            <Text style={styles.freeBadge}>FREE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.deliveryOption,
              deliveryType === 'priority' && styles.deliveryOptionActive,
            ]}
            onPress={() => setDeliveryType('priority')}
            activeOpacity={0.85}>
            <View style={styles.deliveryLeft}>
              <View
                style={[
                  styles.radioDot,
                  deliveryType === 'priority' && styles.radioDotActive,
                ]}>
                {deliveryType === 'priority' && <View style={styles.radioDotInner} />}
              </View>
              <View>
                <Text style={styles.deliveryName}>Priority Next-Day Delivery</Text>
                <Text style={styles.deliveryTime}>Guaranteed within 24-48 hours</Text>
              </View>
            </View>
            <Text style={styles.priorityCost}>{formatTSh(5000)}</Text>
          </TouchableOpacity>
        </View>

        {/* Section 3: Items in this order */}
        <View style={styles.sectionCard}>
          <TouchableOpacity
            style={styles.itemsCollapsibleHeader}
            onPress={() => setIsItemsExpanded(!isItemsExpanded)}
            activeOpacity={0.8}>
            <View style={styles.sectionTitleRow}>
              <Feather name="shopping-bag" size={16} color={BrandColors.heading} />
              <Text style={styles.sectionTitle}>
                Order Items ({cart.reduce((a, b) => a + b.quantity, 0)})
              </Text>
            </View>
            <Feather
              name={isItemsExpanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={BrandColors.secondaryText}
            />
          </TouchableOpacity>

          {isItemsExpanded ? (
            <View style={styles.itemsList}>
              {cart.map((item, idx) => (
                <View
                  key={`${item.product.id}-${item.size}-${item.color}-${idx}`}
                  style={styles.itemRow}>
                  <Image source={{ uri: item.product.image }} style={styles.itemThumb} />
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemTitle} numberOfLines={1}>
                      {item.product.name}
                    </Text>
                    <Text style={styles.itemVariant}>
                      Size: {item.size} • Qty: {item.quantity}
                    </Text>
                    <Text style={styles.itemPrice}>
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
              contentContainerStyle={styles.thumbsScroll}>
              {cart.map((item, idx) => (
                <Image
                  key={`thumb-${idx}`}
                  source={{ uri: item.product.image }}
                  style={styles.thumbMini}
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Section 4: Payment Method */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          <View style={styles.paymentOptions}>
            {PAYMENT_METHODS.map((method) => {
              const isSelected = selectedPayment === method.id;

              return (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.paymentRow,
                    isSelected && styles.paymentRowSelected,
                  ]}
                  onPress={() => setSelectedPayment(method.id)}
                  activeOpacity={0.85}>
                  <View style={styles.paymentLeft}>
                    <View
                      style={[
                        styles.paymentBrandBadge,
                        { backgroundColor: method.brandColor },
                      ]}>
                      <Text style={styles.paymentBrandText}>{method.brandLetter}</Text>
                    </View>
                    <View style={styles.paymentTextCol}>
                      <Text style={styles.paymentName}>{method.name}</Text>
                      <Text style={styles.paymentSubtitle}>{method.subtitle}</Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.radioDot,
                      isSelected && styles.radioDotActive,
                    ]}>
                    {isSelected && <View style={styles.radioDotInner} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Section 5: Voucher Code Input */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Promo Code / Voucher</Text>

          <View style={styles.voucherInputRow}>
            <TextInput
              style={styles.voucherInput}
              placeholder="e.g. AVEX10K, SALE20"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="characters"
              value={voucherCode}
              onChangeText={setVoucherCode}
            />
            <TouchableOpacity
              style={styles.voucherApplyBtn}
              onPress={handleApplyVoucher}
              activeOpacity={0.8}>
              <Text style={styles.voucherApplyText}>Apply</Text>
            </TouchableOpacity>
          </View>

          {appliedCode ? (
            <View style={styles.appliedCodeRow}>
              <Feather name="check-circle" size={13} color={BrandColors.success} />
              <Text style={styles.appliedCodeText}>
                Code &quot;{appliedCode}&quot; active: {formatTSh(appliedDiscount)} discount
              </Text>
            </View>
          ) : null}
        </View>

        {/* Section 6: Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Payment Breakdown</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items Subtotal</Text>
            <Text style={styles.summaryValue}>{formatTSh(cartTotal)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text
              style={[
                styles.summaryValue,
                shippingFee === 0 && { color: BrandColors.success },
              ]}>
              {shippingFee === 0 ? 'Free' : formatTSh(shippingFee)}
            </Text>
          </View>

          {appliedDiscount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: BrandColors.primary }]}>
                Voucher Discount
              </Text>
              <Text style={[styles.summaryValue, { color: BrandColors.primary }]}>
                - {formatTSh(appliedDiscount)}
              </Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total to Pay</Text>
            <Text style={styles.totalValue}>{formatTSh(finalTotal)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Order Placement Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomLabel}>Total Amount</Text>
          <Text style={styles.bottomAmount}>{formatTSh(finalTotal)}</Text>
        </View>

        <TouchableOpacity
          style={[styles.placeOrderBtn, isPlacingOrder && styles.placeOrderBtnDisabled]}
          onPress={handlePlaceOrder}
          disabled={isPlacingOrder}
          activeOpacity={0.88}>
          {isPlacingOrder ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator size="small" color={BrandColors.white} />
              <Text style={styles.placeOrderText}>Placing Order...</Text>
            </View>
          ) : (
            <View style={styles.loadingRow}>
              <Text style={styles.placeOrderText}>Place Order</Text>
              <Feather name="arrow-right" size={17} color={BrandColors.white} />
            </View>
          )}
        </TouchableOpacity>
      </View>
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
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#EAF9F1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  secureText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.success,
  },
  scrollContent: {
    padding: Spacing.regular,
    paddingBottom: Spacing.massive,
    gap: Spacing.medium,
  },
  sectionCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    ...Shadows.soft,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.small,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  changeActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  addressBox: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  addressNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  addressName: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  addressPhone: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  addressDetailText: {
    fontSize: 13,
    color: BrandColors.body,
    lineHeight: 18,
  },
  noAddressBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: BrandColors.primary,
    borderRadius: BorderRadius.md,
  },
  noAddressText: {
    color: BrandColors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  deliveryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.lg,
    padding: 12,
    marginTop: 8,
    borderWidth: 1.5,
    borderColor: '#ECECEC',
  },
  deliveryOptionActive: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFFBF9',
  },
  deliveryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  deliveryName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  deliveryTime: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  freeBadge: {
    fontSize: 12,
    fontWeight: '800',
    color: BrandColors.success,
  },
  priorityCost: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  radioDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioDotActive: {
    borderColor: BrandColors.primary,
  },
  radioDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: BrandColors.primary,
  },
  itemsCollapsibleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  thumbsScroll: {
    gap: 8,
    marginTop: 10,
  },
  thumbMini: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#ECECEC',
  },
  itemsList: {
    marginTop: 12,
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  itemThumb: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#ECECEC',
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  itemVariant: {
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
  paymentOptions: {
    marginTop: 8,
    gap: 8,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.lg,
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#ECECEC',
  },
  paymentRowSelected: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFFBF9',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  paymentBrandBadge: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentBrandText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  paymentTextCol: {
    flex: 1,
  },
  paymentName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  paymentSubtitle: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    marginTop: 1,
  },
  voucherInputRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  voucherInput: {
    flex: 1,
    height: 42,
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.md,
    paddingHorizontal: 12,
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  voucherApplyBtn: {
    backgroundColor: BrandColors.heading,
    paddingHorizontal: 18,
    height: 42,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voucherApplyText: {
    color: BrandColors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  appliedCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  appliedCodeText: {
    fontSize: 12,
    color: BrandColors.success,
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    ...Shadows.soft,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  summaryValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF1',
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small + 2,
    backgroundColor: BrandColors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F2',
  },
  bottomLabel: {
    fontSize: 11,
    color: BrandColors.secondaryText,
  },
  bottomAmount: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  placeOrderBtn: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 22,
    height: 44,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  placeOrderBtnDisabled: {
    opacity: 0.75,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  placeOrderText: {
    color: BrandColors.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
