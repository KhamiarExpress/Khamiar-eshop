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
      <StatusBar style="light" />

      {/* Dimmed Background Container - Replicating Screen 3 in Mockup */}
      <View style={styles.dimmedBackdrop}>
        {/* Subtle ghost checkout background to give the authentic layered sheet look */}
        <SafeAreaView edges={['top']} style={styles.ghostHeaderArea}>
          <View style={styles.ghostHeader}>
            <View style={styles.ghostCircle} />
            <Text style={styles.ghostTitle}>Checkout</Text>
            <View style={styles.ghostCircle} />
          </View>
        </SafeAreaView>
      </View>

      {/* Main White Bottom Sheet Card - Exact match to Screen 3 */}
      <Animated.View style={[styles.bottomCard, animatedCardStyle]}>
        {/* Central Badge Container with Sparkles */}
        <View style={styles.badgeStage}>
          {/* Decorative Sparkle Particles around the badge */}
          <Animated.View style={[styles.sparklesLayer, animatedSparklesStyle]}>
            <View style={[styles.sparkleDot, { top: 0, left: 35, width: 6, height: 6 }]} />
            <View style={[styles.sparkleDot, { top: 12, right: 30, width: 4, height: 4 }]} />
            <View style={[styles.sparkleDot, { top: 38, left: 10, width: 5, height: 5 }]} />
            <View style={[styles.sparkleDot, { top: 44, right: 12, width: 6, height: 6 }]} />
            <View style={[styles.sparkleDot, { bottom: 20, left: 24, width: 4, height: 4 }]} />
            <View style={[styles.sparkleDot, { bottom: 16, right: 26, width: 5, height: 5 }]} />
            <View style={[styles.sparkleStar, { top: 6, right: 60 }]}>
              <Ionicons name="sparkles" size={12} color="#9CA3AF" />
            </View>
            <View style={[styles.sparkleStar, { bottom: 8, left: 45 }]}>
              <Ionicons name="sparkles" size={11} color="#9CA3AF" />
            </View>
          </Animated.View>

          {/* Concentric Double Ring Checkmark Emblem - Exact Match */}
          <Animated.View style={[styles.concentricCheckmarkWrap, animatedBadgeStyle]}>
            <View style={styles.outerRing}>
              <View style={styles.innerDarkCircle}>
                <Feather name="check" size={36} color={BrandColors.white} />
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Headings - Exact Match to Screen 3 */}
        <Text style={styles.orderSuccessTitle}>Order Successful!</Text>
        <Text style={styles.orderSuccessSubtitle}>
          We&apos;re preparing your order.{'\n'}See updates in My Orders.
        </Text>

        {/* Order ID Pill Tag */}
        <View style={styles.orderTagPill}>
          <Text style={styles.orderTagText}>Order #{orderId}</Text>
        </View>

        {/* Action Buttons - Exact Match to Screen 3 */}
        <View style={styles.actionsContainer}>
          {/* Button 1: Go Home (Dark Full Width Pill) */}
          <TouchableOpacity
            style={styles.goHomeBtn}
            onPress={handleGoHome}
            activeOpacity={0.88}>
            <Text style={styles.goHomeBtnText}>Go Home</Text>
          </TouchableOpacity>

          {/* Button 2: Track your order (Secondary Link/Button) */}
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
    backgroundColor: '#272930',
    justifyContent: 'flex-end',
  },
  dimmedBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(25, 27, 33, 0.78)',
  },
  ghostHeaderArea: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
  },
  ghostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    opacity: 0.35,
  },
  ghostCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#4B5563',
  },
  ghostTitle: {
    color: '#E5E7EB',
    fontSize: 17,
    fontWeight: '700',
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
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 12,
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
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#F3F4F6',
    ...Shadows.soft,
  },
  innerDarkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1E1E24',
    justifyContent: 'center',
    alignItems: 'center',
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
    maxWidth: 260,
  },
  orderTagPill: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    marginTop: 12,
    marginBottom: 24,
  },
  orderTagText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.secondaryText,
    letterSpacing: 0.5,
  },
  actionsContainer: {
    width: '100%',
    gap: 12,
  },
  goHomeBtn: {
    backgroundColor: '#1E1E24',
    height: 54,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.card,
  },
  goHomeBtnText: {
    color: BrandColors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  trackOrderBtn: {
    height: 48,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  trackOrderBtnText: {
    color: BrandColors.heading,
    fontSize: 15,
    fontWeight: '700',
  },
});
