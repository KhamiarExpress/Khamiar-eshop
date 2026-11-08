import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { BrandColors, BorderRadius, Spacing } from '@/constants/theme';

export function ProductCardSkeleton() {
  const [shimmerAnim] = useState(() => new Animated.Value(0.45));

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 0.95,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0.45,
          duration: 750,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [shimmerAnim]);

  return (
    <Animated.View style={[styles.card, { opacity: shimmerAnim }]}>
      {/* Image Skeleton */}
      <View style={styles.imagePlaceholder} />

      {/* Info Skeleton */}
      <View style={styles.content}>
        {/* Title bar */}
        <View style={styles.titleBar} />
        <View style={styles.titleBarShort} />

        {/* Rating/Sold row */}
        <View style={styles.statsRow}>
          <View style={styles.starPlaceholder} />
          <View style={styles.soldPlaceholder} />
        </View>

        {/* Price row */}
        <View style={styles.priceRow}>
          <View style={styles.pricePlaceholder} />
          <View style={styles.badgePlaceholder} />
        </View>
      </View>
    </Animated.View>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  const items = Array.from({ length: count }, (_, i) => i);
  return (
    <View style={styles.grid}>
      {items.map((key) => (
        <View key={key} style={styles.gridItem}>
          <ProductCardSkeleton />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.medium,
  },
  gridItem: {
    width: '48.2%',
  },
  card: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: '#EAEAEF',
    overflow: 'hidden',
  },
  imagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#E5E5EB',
  },
  content: {
    padding: 8,
  },
  titleBar: {
    width: '90%',
    height: 11,
    borderRadius: 4,
    backgroundColor: '#E0E0E7',
    marginBottom: 5,
  },
  titleBarShort: {
    width: '60%',
    height: 11,
    borderRadius: 4,
    backgroundColor: '#E8E8EE',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  starPlaceholder: {
    width: 32,
    height: 10,
    borderRadius: 3,
    backgroundColor: '#ECECEF',
  },
  soldPlaceholder: {
    width: 44,
    height: 10,
    borderRadius: 3,
    backgroundColor: '#ECECEF',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  pricePlaceholder: {
    width: 65,
    height: 15,
    borderRadius: 4,
    backgroundColor: '#DCDCE3',
  },
  badgePlaceholder: {
    width: 22,
    height: 12,
    borderRadius: 3,
    backgroundColor: '#ECECEF',
  },
});
