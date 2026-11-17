import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';

export default function OrderSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    orderId?: string;
    total?: string;
    deliveryDate?: string;
  }>();

  const orderId = params.orderId || 'AVX-892104';

  // Animation values
  const badgeScale = useSharedValue(0.2);
  const badgeOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(50);
  const cardOpacity = useSharedValue(0);
  const sparklesScale = useSharedValue(0.4);

  useEffect(() => {
    badgeScale.value = withSpring(1, { damping: 12, stiffness: 120 });
    badgeOpacity.value = withTiming(1, { duration: 350 });

    sparklesScale.value = withDelay(
      200,
      withSpring(1, { damping: 10, stiffness: 100 })
    );

    cardTranslateY.value = withDelay(
      150,
      withSpring(0, { damping: 14, stiffness: 100 })
    );
    cardOpacity.value = withDelay(150, withTiming(1, { duration: 400 }));
  }, [badgeOpacity, badgeScale, cardOpacity, cardTranslateY, sparklesScale]);

  const animatedBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
    opacity: badgeOpacity.value,
  }));

  const animatedSparklesStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sparklesScale.value }],
    opacity: badgeOpacity.value,
  }));

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: cardTranslateY.value }],
    opacity: cardOpacity.value,
  }));

  const handleGoHome = () => {
    router.replace('/(tabs)');
  };

  const handleTrackOrder = () => {
    router.push({
      pathname: '/orders/track',
      params: { orderId },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Authentic Background Layer: Exact Checkout Screen with Payment Methods from Screen 2 */}
      <View style={styles.dimmedBackdrop}>
        <SafeAreaView edges={['top']} style={styles.bgHeaderArea}>
          {/* Header matching Mockup Screen 2 & 3 */}
          <View style={styles.bgHeader}>
            <View style={styles.bgHeaderBtn}>
              <Feather name="chevron-left" size={20} color="#111827" />
            </View>
            <Text style={styles.bgHeaderTitle}>Checkout</Text>
            <View style={styles.bgHeaderBtn}>
              <Feather name="more-vertical" size={18} color="#111827" />
            </View>
          </View>

          {/* Payment Method Card - Exactly matching Mockup Screen 2 & 3 */}
          <View style={styles.bgPaymentCard}>
            {/* Row 1: Master Card */}
            <View style={styles.bgPaymentRow}>
              <View style={styles.bgRowLeft}>
                <View style={styles.mastercardLogoWrap}>
                  <View style={styles.mastercardRedCircle} />
                  <View style={styles.mastercardOrangeCircle} />
                </View>
                <Text style={styles.bgPaymentName}>Master Card</Text>
                <Text style={styles.bgPaymentSubtitle}>******** 8463</Text>
              </View>
              <View style={styles.bgBlackCheckCircle}>
                <Feather name="check" size={11} color="#FFFFFF" />
              </View>
            </View>

            <View style={styles.bgRowDivider} />

            {/* Row 2: Paypal */}
            <View style={styles.bgPaymentRow}>
              <View style={styles.bgRowLeft}>
                <View style={[styles.bgMethodIconBadge, { backgroundColor: '#F0F4FA' }]}>
                  <Ionicons name="logo-paypal" size={16} color="#003087" />
                </View>
                <Text style={styles.bgPaymentName}>Paypal</Text>
                <Text style={styles.bgPaymentSubtitle}>orb*****@gmail.com</Text>
              </View>
              <View style={styles.bgHollowRadioCircle} />
            </View>

            <View style={styles.bgRowDivider} />

            {/* Row 3: Apple Pay */}
            <View style={styles.bgPaymentRow}>
              <View style={styles.bgRowLeft}>
                <View style={[styles.bgMethodIconBadge, { backgroundColor: '#F3F4F6' }]}>
                  <Ionicons name="logo-apple" size={17} color="#000000" />
                </View>
                <Text style={styles.bgPaymentName}>Apple Pay</Text>
              </View>
              <View style={styles.bgHollowRadioCircle} />
            </View>

            {/* Centered + Add Payment Method Button */}
            <View style={styles.bgAddPaymentPill}>
              <Feather name="plus" size={14} color="#111827" style={{ marginRight: 6 }} />
              <Text style={styles.bgAddPaymentText}>Add Payment Method</Text>
            </View>
          </View>
        </SafeAreaView>

        {/* Translucent wash overlay */}
        <View style={styles.washOverlay} />
      </View>

      {/* Main White Bottom Sheet Card - Exact match to Screen 3 */}
      <Animated.View style={[styles.bottomCard, animatedCardStyle]}>
        {/* Central Badge Container with Sparkles */}
        <View style={styles.badgeStage}>
          {/* Celebratory Sparkle Particles in Avex Brand Colors */}
          <Animated.View style={[styles.sparklesLayer, animatedSparklesStyle]}>
            <View style={[styles.sparkleDot, { top: 0, left: 35, width: 7, height: 7, backgroundColor: '#FFB800' }]} />
            <View style={[styles.sparkleDot, { top: 12, right: 30, width: 5, height: 5, backgroundColor: BrandColors.primary }]} />
            <View style={[styles.sparkleDot, { top: 38, left: 10, width: 6, height: 6, backgroundColor: '#FF6B00' }]} />
            <View style={[styles.sparkleDot, { top: 44, right: 12, width: 7, height: 7, backgroundColor: '#FFB800' }]} />
            <View style={[styles.sparkleDot, { bottom: 20, left: 24, width: 5, height: 5, backgroundColor: BrandColors.primary }]} />
            <View style={[styles.sparkleDot, { bottom: 16, right: 26, width: 6, height: 6, backgroundColor: '#FFA07A' }]} />
            <View style={[styles.sparkleStar, { top: 6, right: 58 }]}>
              <Ionicons name="sparkles" size={14} color="#FFB800" />
            </View>
            <View style={[styles.sparkleStar, { bottom: 8, left: 42 }]}>
              <Ionicons name="sparkles" size={13} color={BrandColors.primary} />
            </View>
          </Animated.View>

          {/* Concentric Double Ring Checkmark Emblem - Avex Vibrant Brand Styling */}
          <Animated.View style={[styles.concentricCheckmarkWrap, animatedBadgeStyle]}>
            <View style={styles.outerRing}>
              <LinearGradient
                colors={['#FF6B00', '#FF3D00']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.innerOrangeCircle}>
                <Feather name="check" size={38} color={BrandColors.white} />
              </LinearGradient>
            </View>
          </Animated.View>
        </View>

        {/* Headings */}
        <Text style={styles.orderSuccessTitle}>Order Successful!</Text>
        <Text style={styles.orderSuccessSubtitle}>
          We&apos;re preparing your order.{'\n'}See updates in My Orders.
        </Text>

        {/* Order ID Pill Tag - Avex Brand Styled */}
        <View style={styles.orderTagPill}>
          <Text style={styles.orderTagText}>Order #{orderId}</Text>
        </View>

        {/* Action Buttons - Brand Colored */}
        <View style={styles.actionsContainer}>
          {/* Button 1: Go Home (Avex Vibrant Orange Full Width Pill) */}
          <TouchableOpacity
            style={styles.goHomeBtn}
            onPress={handleGoHome}
            activeOpacity={0.88}>
            <Text style={styles.goHomeBtnText}>Go Home</Text>
          </TouchableOpacity>

          {/* Button 2: Track your order (Secondary Avex Pill) */}
          <TouchableOpacity
            style={styles.trackOrderBtn}
            onPress={handleTrackOrder}
            activeOpacity={0.75}>
            <Text style={styles.trackOrderBtnText}>Track your order</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EBEBF0',
    justifyContent: 'flex-end',
  },
  dimmedBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(245, 245, 248, 0.88)',
  },
  bgHeaderArea: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
  },
  bgHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  bgHeaderBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECECEF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.soft,
  },
  bgHeaderTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  bgPaymentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#ECECEF',
    ...Shadows.soft,
  },
  bgPaymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  bgRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  mastercardLogoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 32,
    height: 22,
    justifyContent: 'center',
  },
  mastercardRedCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EB001B',
  },
  mastercardOrangeCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F79E1B',
    marginLeft: -7,
    opacity: 0.95,
  },
  bgMethodIconBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bgPaymentName: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#111827',
  },
  bgPaymentSubtitle: {
    fontSize: 12.5,
    color: '#9CA3AF',
    marginLeft: 'auto',
    marginRight: 14,
  },
  bgRowDivider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  bgBlackCheckCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1E1E24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bgHollowRadioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
  },
  bgAddPaymentPill: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 22,
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  bgAddPaymentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  washOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.42)',
  },
  bottomCard: {
    backgroundColor: BrandColors.white,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: 36,
    paddingBottom: Spacing.massive,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 16,
  },
  badgeStage: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 20,
  },
  sparklesLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sparkleDot: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: '#9CA3AF',
  },
  sparkleStar: {
    position: 'absolute',
  },
  concentricCheckmarkWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerRing: {
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#FFE0D1',
    shadowColor: BrandColors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 6,
  },
  innerOrangeCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  orderSuccessTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: BrandColors.heading,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  orderSuccessSubtitle: {
    fontSize: 14,
    color: BrandColors.secondaryText,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    maxWidth: 270,
  },
  orderTagPill: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 14,
    marginBottom: 24,
  },
  orderTagText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: 0.3,
  },
  actionsContainer: {
    width: '100%',
    gap: 12,
  },
  goHomeBtn: {
    backgroundColor: BrandColors.primary,
    height: 54,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  goHomeBtnText: {
    color: BrandColors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  trackOrderBtn: {
    height: 52,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  trackOrderBtnText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
  },
});
