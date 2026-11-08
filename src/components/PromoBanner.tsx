import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { PROMO_BANNERS, PromoBannerItem } from '@/data/mockData';

interface PromoBannerProps {
  onPress?: (item: PromoBannerItem) => void;
}

export function PromoBanner({ onPress }: PromoBannerProps) {
  const { width: windowWidth } = useWindowDimensions();
  const bannerWidth = windowWidth - Spacing.regular * 2;
  const flatListRef = useRef<FlatList<PromoBannerItem>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  // Keep ref synchronized with state for interval callback
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Automatic sliding to the left every 3.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndexRef.current + 1) % PROMO_BANNERS.length;
      flatListRef.current?.scrollToOffset({
        offset: nextIndex * bannerWidth,
        animated: true,
      });
      setActiveIndex(nextIndex);
    }, 3800);

    return () => clearInterval(timer);
  }, [bannerWidth]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / bannerWidth);
    if (index >= 0 && index < PROMO_BANNERS.length && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const handleDotPress = (index: number) => {
    flatListRef.current?.scrollToOffset({
      offset: index * bannerWidth,
      animated: true,
    });
    setActiveIndex(index);
  };

  const renderBannerItem = ({ item }: { item: PromoBannerItem }) => {
    return (
      <View style={[styles.slideWrapper, { width: bannerWidth }]}>
        <LinearGradient
          colors={item.gradient}
          start={{ x: 0, y: 0.2 }}
          end={{ x: 1, y: 0.9 }}
          style={styles.container}>
          {/* Subtle decorative background glow circles */}
          <View style={styles.bubbleLarge} />
          <View style={styles.bubbleSmall} />

          {/* Left Text & CTA Content */}
          <View style={styles.content}>
            {/* Tag Badge */}
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>{item.tag}</Text>
            </View>

            <Text style={styles.headline}>{item.headline}</Text>

            <TouchableOpacity
              style={styles.shopNowButton}
              onPress={() => onPress?.(item)}
              activeOpacity={0.85}>
              <Text
                style={[
                  styles.shopNowText,
                  { color: item.buttonColor || BrandColors.heading },
                ]}>
                {item.buttonText}
              </Text>
              <Feather
                name="arrow-right"
                size={13}
                color={item.buttonColor || BrandColors.primary}
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          {/* Right Product Spotlight Image */}
          <TouchableOpacity
            style={styles.imageContainer}
            onPress={() => onPress?.(item)}
            activeOpacity={0.9}>
            <Image
              source={{ uri: item.image }}
              style={styles.bannerImage}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.outerContainer}>
      <FlatList
        ref={flatListRef}
        data={PROMO_BANNERS}
        keyExtractor={(item) => item.id}
        renderItem={renderBannerItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        decelerationRate="fast"
        snapToInterval={bannerWidth}
        snapToAlignment="start"
        bounces={false}
        contentContainerStyle={styles.flatListContent}
      />

      {/* Pagination Dots */}
      <View style={styles.paginationDotsContainer}>
        {PROMO_BANNERS.map((_, index) => {
          const isActive = index === activeIndex;
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleDotPress(index)}
              style={[
                styles.paginationDot,
                isActive && styles.paginationDotActive,
              ]}
              hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    marginVertical: Spacing.medium,
    position: 'relative',
  },
  flatListContent: {
    alignItems: 'center',
  },
  slideWrapper: {
    paddingHorizontal: 1,
    ...Shadows.soft,
  },
  container: {
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.medium,
    paddingBottom: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 148,
    overflow: 'hidden',
    position: 'relative',
  },
  bubbleLarge: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    top: -45,
    right: 45,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 95,
    height: 95,
    borderRadius: 47.5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    bottom: -20,
    left: 75,
  },
  content: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'center',
    paddingRight: Spacing.small,
  },
  tagBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  tagText: {
    color: BrandColors.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  headline: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.white,
    lineHeight: 22,
    marginBottom: Spacing.small + 2,
    letterSpacing: -0.3,
  },
  shopNowButton: {
    backgroundColor: BrandColors.white,
    paddingHorizontal: Spacing.regular,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.soft,
  },
  shopNowText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  imageContainer: {
    width: 115,
    height: 115,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  paginationDotsContainer: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    zIndex: 10,
  },
  paginationDot: {
    width: 6,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  paginationDotActive: {
    width: 18,
    backgroundColor: BrandColors.white,
  },
});
