import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Share,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { PRODUCTS, Product, formatTSh } from '@/data/mockData';
import { useShop } from '@/context/ShopContext';

export default function ProductDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, toggleWishlist, isWishlisted } = useShop();

  const product: Product =
    PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.value || '#5B1E29');
  const [quantity, setQuantity] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const selectedColorObj = product.colors.find((c) => c.value === selectedColor);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${product.name} on Avex for ${formatTSh(product.price)}!`,
      });
    } catch {
      // ignore
    }
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeContainer}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={handleBack}
          activeOpacity={0.8}
          accessibilityLabel="Go back">
          <Feather name="arrow-left" size={20} color={BrandColors.heading} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Details</Text>

        <View style={styles.headerRightActions}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => toggleWishlist(product.id)}
            activeOpacity={0.8}
            accessibilityLabel="Toggle Wishlist">
            <Ionicons
              name={isWishlisted(product.id) ? 'heart' : 'heart-outline'}
              size={20}
              color={BrandColors.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconCircle}
            onPress={handleShare}
            activeOpacity={0.8}
            accessibilityLabel="Share product">
            <Feather name="share-2" size={19} color={BrandColors.heading} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Main Product Hero Image Card */}
        <View style={styles.heroCard}>
          <Image
            source={{ uri: product.images[selectedImageIndex] || product.image }}
            style={styles.heroImage}
            resizeMode="cover"
          />

          {/* Floating Thumbnail Switcher inside image card */}
          <View style={styles.thumbnailContainer}>
            {product.images.map((imgUri, index) => {
              const isSelected = selectedImageIndex === index;
              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedImageIndex(index)}
                  activeOpacity={0.85}
                  style={[
                    styles.thumbnailItem,
                    isSelected && styles.thumbnailItemSelected,
                  ]}>
                  <Image source={{ uri: imgUri }} style={styles.thumbnailImage} />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Product Title, Subtitle & Stepper */}
        <View style={styles.infoRow}>
          <View style={styles.titleWrapper}>
            <View style={styles.titleBadgeRow}>
              {product.badgeText === 'Choice' && (
                <View style={styles.choiceBadge}>
                  <Text style={styles.choiceBadgeText}>Choice</Text>
                </View>
              )}
              {(product.badgeText === 'Avex Deal' ||
                product.badgeText === '11.11 Sale' ||
                product.badgeText === 'SuperDeal') && (
                <View style={styles.saleBadge}>
                  <Text style={styles.saleBadgeText}>
                    {product.badgeText === '11.11 Sale' ? 'Avex Deal' : product.badgeText}
                  </Text>
                </View>
              )}
              <Text style={styles.productTitle}>{product.name}</Text>
            </View>
            <Text style={styles.productSubtitle}>{product.subtitle}</Text>
          </View>

          {/* Quantity Stepper */}
          <View style={styles.stepperContainer}>
            <TouchableOpacity
              style={styles.stepButton}
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              activeOpacity={0.7}>
              <Feather name="minus" size={15} color={BrandColors.heading} />
            </TouchableOpacity>

            <Text style={styles.quantityText}>
              {quantity < 10 ? `0${quantity}` : quantity}
            </Text>

            <TouchableOpacity
              style={styles.stepPlusButton}
              onPress={() => setQuantity((q) => q + 1)}
              activeOpacity={0.7}>
              <Feather name="plus" size={15} color={BrandColors.white} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Avex Social Proof & Rating */}
        <TouchableOpacity
          style={styles.socialProofRow}
          onPress={() =>
            router.push({
              pathname: '/reviews/[productId]',
              params: { productId: product.id },
            })
          }
          activeOpacity={0.75}>
          {product.soldCount && (
            <>
              <Text style={styles.soldCountText}>{product.soldCount}</Text>
              <Text style={styles.dividerDot}>•</Text>
            </>
          )}
          <View style={styles.starRow}>
            <Ionicons name="star" size={14} color="#FFB800" />
            <Text style={styles.ratingScore}>{product.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.reviewsCountText}>({product.reviewsCount} reviews)</Text>
          <Feather name="chevron-right" size={14} color={BrandColors.secondaryText} style={{ marginLeft: 2 }} />
        </TouchableOpacity>

        {/* Pricing Banner with TSh & Discounts */}
        <View style={styles.priceBanner}>
          <View style={styles.priceRow}>
            <Text style={styles.currencyPrefix}>TSh</Text>
            <Text style={styles.priceAmount}>
              {Math.round(product.price).toLocaleString('en-US')}
            </Text>
            {product.originalPrice && (
              <Text style={styles.originalPriceText}>
                {formatTSh(product.originalPrice)}
              </Text>
            )}
            {product.discountPercent && (
              <View style={styles.discountPill}>
                <Text style={styles.discountPillText}>-{product.discountPercent}%</Text>
              </View>
            )}
          </View>

          {product.voucherText && (
            <View style={styles.voucherRow}>
              <View style={styles.voucherChip}>
                <Ionicons name="pricetag" size={11} color={BrandColors.primary} style={{ marginRight: 4 }} />
                <Text style={styles.voucherChipText}>{product.voucherText}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Select Size and Select Color Sections - Separated to avoid overlap on mobile */}
        <View style={styles.optionsSection}>
          {/* Size Options */}
          <View style={styles.optionBlock}>
            <View style={styles.optionHeaderRow}>
              <Text style={styles.optionLabel}>Select Size</Text>
              {selectedSize ? (
                <Text style={styles.selectedOptionText}>• {selectedSize}</Text>
              ) : null}
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.sizesRow}>
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.sizeChip,
                      isSelected ? styles.sizeChipActive : styles.sizeChipInactive,
                    ]}
                    onPress={() => setSelectedSize(size)}
                    activeOpacity={0.8}>
                    <Text
                      style={[
                        styles.sizeText,
                        isSelected ? styles.sizeTextActive : styles.sizeTextInactive,
                      ]}>
                      {size}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Color Options */}
          <View style={styles.optionBlock}>
            <View style={styles.optionHeaderRow}>
              <Text style={styles.optionLabel}>Select Color</Text>
              {selectedColorObj ? (
                <Text style={styles.selectedOptionText}>• {selectedColorObj.name}</Text>
              ) : null}
            </View>
            <View style={styles.colorsRow}>
              {product.colors.map((colorObj) => {
                const isSelected = selectedColor === colorObj.value;
                return (
                  <TouchableOpacity
                    key={colorObj.value}
                    style={[
                      styles.colorSwatchRing,
                      isSelected && styles.colorSwatchRingActive,
                    ]}
                    onPress={() => setSelectedColor(colorObj.value)}
                    activeOpacity={0.8}>
                    <View
                      style={[
                        styles.colorSwatchDot,
                        { backgroundColor: colorObj.value },
                      ]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.descriptionSection}>
          <Text style={styles.descriptionHeading}>Description</Text>
          <Text
            style={styles.descriptionText}
            numberOfLines={isExpanded ? undefined : 3}>
            {product.description}
          </Text>
          <TouchableOpacity
            onPress={() => setIsExpanded(!isExpanded)}
            activeOpacity={0.7}
            style={styles.learnMoreBtn}>
            <Text style={styles.learnMoreText}>
              {isExpanded ? 'Show Less' : 'Learn More'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Customer Reviews Teaser */}
        <View style={styles.reviewsTeaserCard}>
          <View style={styles.reviewsTeaserHeader}>
            <View>
              <Text style={styles.reviewsTeaserTitle}>Customer Reviews</Text>
              <View style={styles.teaserStarsRow}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Ionicons
                    key={s}
                    name={s <= Math.round(product.rating) ? 'star' : 'star-outline'}
                    size={14}
                    color="#FFB800"
                  />
                ))}
                <Text style={styles.teaserRatingText}>
                  {product.rating.toFixed(1)} ({product.reviewsCount})
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/reviews/[productId]',
                  params: { productId: product.id },
                })
              }
              activeOpacity={0.75}>
              <Text style={styles.viewAllReviewsText}>View All ({product.reviewsCount})</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.writeReviewTeaserBtn}
            onPress={() =>
              router.push({
                pathname: '/reviews/write',
                params: { productId: product.id },
              })
            }
            activeOpacity={0.8}>
            <Feather name="edit-3" size={14} color={BrandColors.primary} />
            <Text style={styles.writeReviewTeaserText}>Write a Review (+50 VIP pts)</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View style={styles.bottomBar}>
        {/* Bordered Price Container */}
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>{formatTSh(product.price * quantity)}</Text>
        </View>

        {/* Add to Cart Primary Button */}
        <TouchableOpacity
          style={[styles.addToCartButton, isAdded && styles.addToCartButtonAdded]}
          onPress={handleAddToCart}
          activeOpacity={0.88}>
          <Feather
            name={isAdded ? 'check' : 'plus'}
            size={18}
            color={BrandColors.white}
            style={styles.btnIcon}
          />
          <Text style={styles.addToCartText}>
            {isAdded ? 'Added to cart!' : 'Add to cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingBottom: 24,
  },
  heroCard: {
    width: '100%',
    height: 380,
    borderRadius: BorderRadius.xxl,
    overflow: 'hidden',
    backgroundColor: BrandColors.lightGray,
    position: 'relative',
    marginVertical: Spacing.small,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  thumbnailContainer: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: BorderRadius.full,
    paddingVertical: 5,
    paddingHorizontal: 8,
    gap: 8,
    ...Shadows.soft,
  },
  thumbnailItem: {
    width: 42,
    height: 42,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: BrandColors.lightGray,
  },
  thumbnailItemSelected: {
    borderColor: BrandColors.primary,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.regular,
    marginBottom: Spacing.regular,
  },
  titleWrapper: {
    flex: 1,
    paddingRight: Spacing.small,
  },
  productTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: BrandColors.heading,
    letterSpacing: -0.3,
  },
  productSubtitle: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    marginTop: 3,
  },
  titleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  choiceBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 4,
  },
  choiceBadgeText: {
    color: '#111827',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  saleBadge: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 4,
  },
  saleBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  socialProofRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -8,
    marginBottom: Spacing.medium,
  },
  soldCountText: {
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
  dividerDot: {
    fontSize: 12,
    color: '#CBD5E1',
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingScore: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  reviewsCountText: {
    fontSize: 12,
    color: BrandColors.secondaryText,
  },
  priceBanner: {
    backgroundColor: '#FFF9F5',
    borderWidth: 1,
    borderColor: '#FFE2D1',
    borderRadius: BorderRadius.lg,
    padding: Spacing.medium,
    marginBottom: Spacing.medium,
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 8,
  },
  currencyPrefix: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  priceAmount: {
    fontSize: 24,
    fontWeight: '900',
    color: BrandColors.heading,
  },
  originalPriceText: {
    fontSize: 14,
    color: BrandColors.mutedText,
    textDecorationLine: 'line-through',
  },
  discountPill: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  discountPillText: {
    color: BrandColors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  voucherRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voucherChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2EB',
    borderWidth: 1,
    borderColor: '#FFD9C6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  voucherChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.lightGray,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 6,
    paddingVertical: 4,
    gap: 8,
  },
  stepButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepPlusButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  optionsSection: {
    marginVertical: Spacing.medium,
    gap: Spacing.regular,
  },
  optionBlock: {
    gap: 8,
  },
  optionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  selectedOptionText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  sizesRow: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 2,
  },
  sizeChip: {
    minWidth: 46,
    height: 40,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  sizeChipActive: {
    backgroundColor: BrandColors.primary,
  },
  sizeChipInactive: {
    backgroundColor: BrandColors.lightGray,
  },
  sizeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  sizeTextActive: {
    color: BrandColors.white,
  },
  sizeTextInactive: {
    color: BrandColors.heading,
  },
  colorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 2,
  },
  colorSwatchRing: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
  colorSwatchRingActive: {
    borderColor: BrandColors.primary,
  },
  colorSwatchDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  descriptionSection: {
    marginTop: Spacing.regular,
    paddingTop: Spacing.small,
  },
  descriptionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.heading,
    marginBottom: Spacing.small,
  },
  descriptionText: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    lineHeight: 20,
  },
  learnMoreBtn: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  learnMoreText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    gap: Spacing.medium,
    backgroundColor: BrandColors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F2',
  },
  priceContainer: {
    borderWidth: 1.5,
    borderColor: BrandColors.border,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 16,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  addToCartButton: {
    flex: 1,
    height: 52,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    ...Shadows.primaryBtn,
  },
  addToCartButtonAdded: {
    backgroundColor: BrandColors.success,
  },
  btnIcon: {
    marginRight: 2,
  },
  addToCartText: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.white,
  },
  reviewsTeaserCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    marginTop: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  reviewsTeaserHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewsTeaserTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  teaserStarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 3,
  },
  teaserRatingText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.heading,
    marginLeft: 4,
  },
  viewAllReviewsText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  writeReviewTeaserBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#FFF2EB',
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.medium,
    borderWidth: 1,
    borderColor: '#FFD9C6',
  },
  writeReviewTeaserText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
});
