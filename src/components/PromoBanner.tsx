import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { PROMO_BANNER } from '@/data/mockData';

interface PromoBannerProps {
  onPress?: () => void;
}

export function PromoBanner({ onPress }: PromoBannerProps) {
  return (
    <View style={styles.shadowWrapper}>
      <LinearGradient
        colors={[BrandColors.promoPinkStart, BrandColors.promoPinkEnd]}
        start={{ x: 0, y: 0.2 }}
        end={{ x: 1, y: 0.9 }}
        style={styles.container}>
        {/* Subtle decorative background circles */}
        <View style={styles.bubbleLarge} />
        <View style={styles.bubbleSmall} />

        <View style={styles.content}>
          <Text style={styles.headline}>{PROMO_BANNER.headline}</Text>

          <TouchableOpacity style={styles.shopNowButton} onPress={onPress} activeOpacity={0.85}>
            <Text style={styles.shopNowText}>{PROMO_BANNER.buttonText}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={{ uri: PROMO_BANNER.image }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrapper: {
    marginVertical: Spacing.medium,
    ...Shadows.soft,
  },
  container: {
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 140,
    overflow: 'hidden',
    position: 'relative',
  },
  bubbleLarge: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    top: -40,
    right: 40,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    bottom: -20,
    left: 80,
  },
  content: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'center',
  },
  headline: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.white,
    lineHeight: 23,
    marginBottom: Spacing.medium,
    letterSpacing: -0.3,
  },
  shopNowButton: {
    backgroundColor: BrandColors.white,
    paddingHorizontal: Spacing.regular,
    paddingVertical: 9,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    ...Shadows.soft,
  },
  shopNowText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.dark,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginLeft: Spacing.small,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
});
