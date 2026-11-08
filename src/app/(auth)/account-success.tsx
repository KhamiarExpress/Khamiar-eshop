import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { SuccessBadge } from '@/components/SuccessBadge';
import { AnimatedConfetti } from '@/components/AnimatedConfetti';

export default function AccountSuccessScreen() {
  const router = useRouter();

  // Animations matching the reference celebratory feel
  const badgeScale = useSharedValue(0.1);
  const badgeOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(24);
  const textOpacity = useSharedValue(0);
  const buttonTranslateY = useSharedValue(30);
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    // 1. Badge bouncy spring entrance
    badgeScale.value = withSpring(1, {
      damping: 10,
      stiffness: 110,
      mass: 0.8,
    });
    badgeOpacity.value = withTiming(1, { duration: 400 });

    // 2. Headline and subtitle slide up smoothly
    textTranslateY.value = withDelay(250, withSpring(0, { damping: 14, stiffness: 100 }));
    textOpacity.value = withDelay(250, withTiming(1, { duration: 450 }));

    // 3. Bottom button slides up
    buttonTranslateY.value = withDelay(400, withSpring(0, { damping: 14, stiffness: 100 }));
    buttonOpacity.value = withDelay(400, withTiming(1, { duration: 400 }));
  }, [badgeOpacity, badgeScale, buttonOpacity, buttonTranslateY, textOpacity, textTranslateY]);

  const animatedBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
    opacity: badgeOpacity.value,
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: textTranslateY.value }],
    opacity: textOpacity.value,
  }));

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: buttonTranslateY.value }],
    opacity: buttonOpacity.value,
  }));

  const handleDone = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Vibrant Avex Orange Gradient Background */}
      <LinearGradient
        colors={['#FF6D00', '#FF5500', '#E54500']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.2, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Ambient background glow highlights */}
      <View style={styles.ambientGlow} />

      <SafeAreaView edges={['top', 'bottom']} style={styles.safeContainer}>
        {/* Center Content Section */}
        <View style={styles.centerWrapper}>
          {/* Badge & Confetti Container */}
          <View style={styles.badgeStage}>
            {/* Animated Confetti bursting around the badge */}
            <AnimatedConfetti />

            {/* Central Scalloped Rosette Badge with Avex Orange Checkmark */}
            <Animated.View style={[styles.badgeContainer, animatedBadgeStyle]}>
              <SuccessBadge size={140} badgeColor="#FFFFFF" checkColor={BrandColors.primary} />
            </Animated.View>
          </View>

          {/* Headline & Subtitle */}
          <Animated.View style={[styles.textContainer, animatedTextStyle]}>
            <Text style={styles.title}>Account Successful!</Text>
            <Text style={styles.subtitle}>
              Your account is ready. Let&apos;s begin for a better Avex experience.
            </Text>
          </Animated.View>
        </View>

        {/* Bottom Done Pill Button (Matching the reference design) */}
        <Animated.View style={[styles.bottomContainer, animatedButtonStyle]}>
          <TouchableOpacity
            style={styles.doneButton}
            onPress={handleDone}
            activeOpacity={0.9}>
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  ambientGlow: {
    position: 'absolute',
    top: '25%',
    left: '15%',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    zIndex: 1,
  },
  safeContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.extraLarge,
    paddingVertical: Spacing.medium,
    zIndex: 10,
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeStage: {
    width: 320,
    height: 320,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badgeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    ...Shadows.card,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: Spacing.large,
    paddingHorizontal: Spacing.small,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: -0.4,
    marginBottom: Spacing.small,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.92)',
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  bottomContainer: {
    paddingBottom: Spacing.small,
  },
  doneButton: {
    backgroundColor: BrandColors.white,
    height: 56,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.soft,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: 0.2,
  },
});
