import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { ONBOARDING_SLIDES, OnboardingSlide } from '@/data/mockData';
import { setOnboardingCompleted } from '@/services/authStorage';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const isInteracting = useRef(false);

  const handleGetStarted = () => {
    setOnboardingCompleted();
    router.push('/(auth)/signup');
  };

  const handleSkip = () => {
    setOnboardingCompleted();
    router.replace('/(tabs)');
  };

  const scrollToIndex = (index: number) => {
    if (index >= 0 && index < ONBOARDING_SLIDES.length) {
      setActiveIndex(index);
      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
      });
    }
  };

  // Auto-advance slides periodically when user is not manually swiping
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isInteracting.current) {
        setActiveIndex((prevIndex) => {
          const next = (prevIndex + 1) % ONBOARDING_SLIDES.length;
          flatListRef.current?.scrollToIndex({
            index: next,
            animated: true,
          });
          return next;
        });
      }
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / width);
      if (index >= 0 && index < ONBOARDING_SLIDES.length) {
        setActiveIndex(index);
      }
      isInteracting.current = false;
    },
    []
  );

  const renderSlideItem = ({ item }: { item: OnboardingSlide }) => {
    return (
      <View style={styles.slideItem}>
        {/* Top Graphic Collage with Angled Cards */}
        <View style={styles.collageContainer}>
          <LinearGradient
            colors={['#EAECEF', '#F4F5F8', '#FFFFFF']}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.cardsWrapper}>
            {/* Card 1: Top Left */}
            <View style={[styles.photoCard, styles.cardTopLeft]}>
              <Image
                source={{ uri: item.images[0]?.uri }}
                style={styles.cardImage}
                resizeMode="cover"
              />
            </View>

            {/* Card 2: Center Featured Card */}
            <View style={[styles.photoCard, styles.cardCenter]}>
              <Image
                source={{ uri: item.images[1]?.uri }}
                style={styles.cardImage}
                resizeMode="cover"
              />
            </View>

            {/* Card 3: Top Right */}
            <View style={[styles.photoCard, styles.cardRight]}>
              <Image
                source={{ uri: item.images[2]?.uri }}
                style={styles.cardImage}
                resizeMode="cover"
              />
            </View>

            {/* Card 4: Bottom Accent */}
            <View style={[styles.photoCard, styles.cardBottomAccent]}>
              <Image
                source={{ uri: item.images[3]?.uri }}
                style={styles.cardImage}
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Soft fade into sheet */}
          <LinearGradient
            colors={['transparent', 'rgba(255,255,255,0.85)', '#FFFFFF']}
            style={styles.fadeOverlay}
          />
        </View>

        {/* Text Container for current slide */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Bar with Skip Option */}
      <SafeAreaView edges={['top']} style={styles.topBar}>
        <View style={{ flex: 1 }} />
        <TouchableOpacity
          onPress={handleSkip}
          activeOpacity={0.7}
          style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Swipable Sliding Carousel */}
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        renderItem={renderSlideItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScrollBeginDrag={() => {
          isInteracting.current = true;
        }}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        style={styles.carousel}
      />

      {/* Bottom Sticky Action Area */}
      <SafeAreaView edges={['bottom']} style={styles.bottomSheet}>
        {/* Dot Pagination Indicator */}
        <View style={styles.pagination}>
          {ONBOARDING_SLIDES.map((_, index) => {
            const isActive = activeIndex === index;
            return (
              <TouchableOpacity
                key={index}
                onPress={() => scrollToIndex(index)}
                activeOpacity={0.8}
                hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}>
                <View
                  style={[
                    styles.dot,
                    isActive ? styles.activeDot : styles.inactiveDot,
                  ]}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Primary CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleGetStarted}
          activeOpacity={0.88}>
          <Text style={styles.ctaButtonText}>Get Started</Text>
        </TouchableOpacity>

        {/* Existing User Sign In Link */}
        <View style={styles.authLinkRow}>
          <Text style={styles.authPrompt}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')} activeOpacity={0.7}>
            <Text style={styles.authLink}>Sign In</Text>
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
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.tiny,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  skipText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.secondaryText,
  },
  carousel: {
    flex: 1,
  },
  slideItem: {
    width,
    flex: 1,
    justifyContent: 'space-between',
  },
  collageContainer: {
    flex: 1,
    maxHeight: height * 0.54,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#EEF0F4',
  },
  cardsWrapper: {
    width: width * 1.3,
    height: height * 0.58,
    position: 'absolute',
    top: -20,
    left: -width * 0.15,
    transform: [{ rotate: '-8deg' }],
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoCard: {
    position: 'absolute',
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: BrandColors.white,
    borderWidth: 4,
    borderColor: BrandColors.white,
    ...Shadows.card,
  },
  cardTopLeft: {
    width: width * 0.46,
    height: height * 0.22,
    top: 20,
    left: width * 0.08,
  },
  cardCenter: {
    width: width * 0.54,
    height: height * 0.32,
    top: height * 0.12,
    left: width * 0.18,
    zIndex: 5,
  },
  cardRight: {
    width: width * 0.44,
    height: height * 0.34,
    top: 40,
    right: width * 0.12,
    zIndex: 3,
  },
  cardBottomAccent: {
    width: width * 0.36,
    height: height * 0.20,
    bottom: -10,
    right: width * 0.24,
    zIndex: 6,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  fadeOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    zIndex: 10,
  },
  textContainer: {
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.small,
    paddingBottom: Spacing.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: BrandColors.heading,
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 31,
    marginBottom: Spacing.medium,
  },
  subtitle: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: Spacing.small,
  },
  bottomSheet: {
    backgroundColor: BrandColors.white,
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.small,
    paddingBottom: Spacing.large,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.large,
  },
  dot: {
    height: 7,
    borderRadius: 3.5,
  },
  activeDot: {
    width: 22,
    backgroundColor: BrandColors.primary,
  },
  inactiveDot: {
    width: 7,
    backgroundColor: '#E5E7EB',
  },
  ctaButton: {
    width: '100%',
    backgroundColor: BrandColors.primary,
    height: 54,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.white,
    letterSpacing: 0.2,
  },
  authLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.medium,
  },
  authPrompt: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  authLink: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.primary,
  },
});
