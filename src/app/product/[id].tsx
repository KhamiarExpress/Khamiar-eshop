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
import { PRODUCTS, Product } from '@/data/mockData';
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
        message: `Check out ${product.name} on Avex for $${product.price.toFixed(2)}!`,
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

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeContainer}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={() => router.back()}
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
            <Text style={styles.productTitle}>{product.name}</Text>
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
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View style={styles.bottomBar}>
        {/* Bordered Price Container */}
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>${(product.price * quantity).toFixed(2)}</Text>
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
    paddingHorizontal: Spacing.regular,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 110,
  },
  priceText: {
    fontSize: 17,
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
});
