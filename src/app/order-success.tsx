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

      {/* Frosted White / Light Blurred Background Layer - Matching Mockup */}
      <View style={styles.dimmedBackdrop}>
        {/* Subtle ghost checkout background in light blurred aesthetic */}
        <SafeAreaView edges={['top']} style={styles.ghostHeaderArea}>
          <View style={styles.ghostHeader}>
            <View style={styles.ghostCircle} />
            <Text style={styles.ghostTitle}>Checkout</Text>
            <View style={styles.ghostCircle} />
          </View>

          {/* Ghost card behind the frosted white sheet */}
          <View style={styles.ghostCardPreview}>
            <View style={styles.ghostRow}>
              <View style={styles.ghostLogoBox} />
              <View style={styles.ghostLineWide} />
              <View style={styles.ghostRadio} />
            </View>
            <View style={styles.ghostRow}>
              <View style={styles.ghostLogoBox} />
              <View style={[styles.ghostLineWide, { width: 95 }]} />
              <View style={styles.ghostRadio} />
            </View>
          </View>
        </SafeAreaView>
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
  ghostHeaderArea: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
  },
  ghostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    opacity: 0.55,
  },
  ghostCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  ghostTitle: {
    color: '#374151',
    fontSize: 17,
    fontWeight: '700',
  },
  ghostCardPreview: {
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: 20,
    marginTop: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.8)',
    gap: 12,
  },
  ghostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ghostLogoBox: {
    width: 32,
    height: 20,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
  },
  ghostLineWide: {
    width: 120,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E5E7EB',
  },
  ghostRadio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#D1D5DB',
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
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#FFD9C6',
    marginTop: 14,
    marginBottom: 24,
  },
  orderTagText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: BrandColors.primary,
    letterSpacing: 0.5,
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
