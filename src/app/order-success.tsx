import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { formatTSh } from '@/data/mockData';
import { SuccessBadge } from '@/components/SuccessBadge';
import { AnimatedConfetti } from '@/components/AnimatedConfetti';

export default function OrderSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    orderId?: string;
    total?: string;
    deliveryDate?: string;
  }>();

  const orderId = params.orderId || 'AVX-892104';
  const totalAmount = Number(params.total) || 35592;
  const estimatedDelivery = params.deliveryDate || 'Within 3-5 business days';

  // Animation values
  const badgeScale = useSharedValue(0.1);
  const badgeOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(30);
  const cardOpacity = useSharedValue(0);

  useEffect(() => {
    badgeScale.value = withSpring(1, { damping: 11, stiffness: 100 });
    badgeOpacity.value = withTiming(1, { duration: 400 });

    cardTranslateY.value = withDelay(300, withSpring(0, { damping: 14, stiffness: 100 }));
    cardOpacity.value = withDelay(300, withTiming(1, { duration: 400 }));
  }, [badgeOpacity, badgeScale, cardOpacity, cardTranslateY]);

  const animatedBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
    opacity: badgeOpacity.value,
  }));

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: cardTranslateY.value }],
    opacity: cardOpacity.value,
  }));

  const handleCopyOrderId = () => {
    Alert.alert('Order Number Copied', `#${orderId} copied to clipboard.`);
  };

  const handleTrackOrder = () => {
    Alert.alert(
      'Tracking Initialized 📦',
      `Order #${orderId} is currently being prepared at our Dar es Salaam fulfillment hub. You'll receive real-time SMS alerts at each step.`,
      [
        {
          text: 'Back to Home',
          onPress: () => router.replace('/(tabs)'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Confetti celebration burst */}
      <AnimatedConfetti />

      <SafeAreaView edges={['top', 'bottom']} style={styles.safeContainer}>
        <View style={styles.content}>
          {/* Badge Stage */}
          <Animated.View style={[styles.badgeWrap, animatedBadgeStyle]}>
            <SuccessBadge size={110} badgeColor="#FFF2EB" checkColor={BrandColors.primary} />
          </Animated.View>

          <Text style={styles.title}>Order Confirmed!</Text>
          <Text style={styles.subtitle}>
            Thank you for shopping with Avex. Your package is being packed and prepared for express dispatch.
          </Text>

          {/* Receipt Card */}
          <Animated.View style={[styles.receiptCard, animatedCardStyle]}>
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Order Number</Text>
              <TouchableOpacity
                style={styles.orderIdPill}
                onPress={handleCopyOrderId}
                activeOpacity={0.7}>
                <Text style={styles.orderIdText}>#{orderId}</Text>
                <Feather name="copy" size={13} color={BrandColors.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Estimated Delivery</Text>
              <View style={styles.deliveryBadge}>
                <Ionicons name="time-outline" size={13} color={BrandColors.heading} />
                <Text style={styles.deliveryDateText}>{estimatedDelivery}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Shipping Carrier</Text>
              <Text style={styles.carrierText}>Avex Express</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Total Paid</Text>
              <Text style={styles.totalPaidText}>{formatTSh(totalAmount)}</Text>
            </View>
          </Animated.View>
        </View>

        {/* Action Buttons */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.trackBtn}
            onPress={handleTrackOrder}
            activeOpacity={0.88}>
            <Feather name="truck" size={18} color={BrandColors.white} />
            <Text style={styles.trackBtnText}>Track Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() => router.replace('/(tabs)')}
            activeOpacity={0.8}>
            <Text style={styles.continueBtnText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  safeContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
  },
  content: {
    alignItems: 'center',
    paddingTop: Spacing.large,
  },
  badgeWrap: {
    marginBottom: Spacing.medium,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: BrandColors.heading,
    letterSpacing: -0.3,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13.5,
    color: BrandColors.secondaryText,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 320,
    marginBottom: Spacing.large,
  },
  receiptCard: {
    width: '100%',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  receiptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  receiptLabel: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  orderIdPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
  },
  orderIdText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  deliveryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deliveryDateText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  carrierText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.success,
  },
  totalPaidText: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  divider: {
    height: 1,
    backgroundColor: '#ECECEC',
    marginVertical: 10,
  },
  bottomBar: {
    gap: 10,
    paddingBottom: Platform.select({ ios: 10, android: 16 }),
  },
  trackBtn: {
    backgroundColor: BrandColors.primary,
    height: 48,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadows.primaryBtn,
  },
  trackBtnText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  continueBtn: {
    backgroundColor: BrandColors.cardGray,
    height: 48,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  continueBtnText: {
    color: BrandColors.heading,
    fontSize: 14,
    fontWeight: '700',
  },
});
