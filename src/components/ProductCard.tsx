import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Shadows } from '@/constants/theme';
import { Product, formatTSh } from '@/data/mockData';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onPress: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onPress,
}: ProductCardProps) {
  const hasSaleRibbon =
    product.badgeText === 'Avex Deal' ||
    product.badgeText === '11.11 Sale' ||
    product.badgeText === 'SuperDeal';
  const isChoice = product.badgeText === 'Choice';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product)}
      activeOpacity={0.9}>
      {/* Product Image Container */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="cover"
        />

        {/* Orange Brand Ribbon at bottom of image */}
        {hasSaleRibbon && (
          <View style={styles.saleRibbon}>
            <Text style={styles.saleRibbonText}>
              {product.badgeText === '11.11 Sale' ? 'Avex Deal' : product.badgeText}
            </Text>
          </View>
        )}

        {/* Floating Wishlist Heart */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onToggleFavorite(product.id)}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          {isFavorite ? (
            <Ionicons name="heart" size={14} color={BrandColors.primary} />
          ) : (
            <Feather name="heart" size={13} color="#4B5563" />
          )}
        </TouchableOpacity>
      </View>

      {/* Product Information - Compact vertical footprint */}
      <View style={styles.contentContainer}>
        {/* Title with Choice Badge - 1 clean line */}
        <View style={styles.titleRow}>
          {isChoice && (
            <View style={styles.choiceBadge}>
              <Text style={styles.choiceBadgeText}>Choice</Text>
            </View>
          )}
          <Text style={styles.title} numberOfLines={1}>
            {product.name}
          </Text>
        </View>

        {/* Social Proof: Sold Count & Star Rating */}
        <View style={styles.socialProofRow}>
          {product.soldCount && (
            <>
              <Text style={styles.soldCountText}>{product.soldCount}</Text>
              <Text style={styles.dividerDot}>|</Text>
            </>
          )}
          <Ionicons name="star" size={10} color="#FFB800" style={styles.starIcon} />
          <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
          <Text style={styles.reviewCountText}>({product.reviewsCount})</Text>
        </View>

        {/* Voucher / Discount Tag */}
        {product.voucherText ? (
          <View style={styles.voucherContainer}>
            <View
              style={[
                styles.voucherTag,
                product.voucherText.includes('offer')
                  ? styles.voucherTagOffer
                  : styles.voucherTagDiscount,
              ]}>
              {product.voucherText.includes('Sale -') && (
                <Feather
                  name="arrow-down"
                  size={9}
                  color={BrandColors.primary}
                  style={{ marginRight: 2 }}
                />
              )}
              {product.voucherText.includes('off') && (
                <Text style={styles.percentBadge}>%</Text>
              )}
              <Text
                style={[
                  styles.voucherText,
                  product.voucherText.includes('offer')
                    ? styles.voucherTextOffer
                    : styles.voucherTextDiscount,
                ]}
                numberOfLines={1}>
                {product.voucherText}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Price Row (TSh Amount & optional inline original price) */}
        <View style={styles.priceRow}>
          <Text style={styles.currencyPrefix}>TSh</Text>
          <Text style={styles.priceAmount}>
            {Math.round(product.price).toLocaleString('en-US')}
          </Text>
          {product.originalPrice ? (
            <Text style={styles.originalPrice}>
              {formatTSh(product.originalPrice)}
            </Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EAEAEF',
    ...Shadows.soft,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    backgroundColor: BrandColors.cardGray,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  saleRibbon: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: BrandColors.primary,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saleRibbonText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  favoriteButton: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  contentContainer: {
    paddingHorizontal: 8,
    paddingVertical: 7,
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  choiceBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
  },
  choiceBadgeText: {
    color: '#111827',
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: BrandColors.heading,
  },
  socialProofRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  soldCountText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  dividerDot: {
    fontSize: 9,
    color: '#D1D5DB',
    marginHorizontal: 3,
  },
  starIcon: {
    marginRight: 2,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1F2937',
  },
  reviewCountText: {
    fontSize: 9.5,
    color: '#9CA3AF',
    marginLeft: 2,
  },
  voucherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voucherTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 1.5,
    borderRadius: 3,
  },
  voucherTagDiscount: {
    backgroundColor: '#FFF2EB',
    borderWidth: 0.5,
    borderColor: '#FFD9C6',
  },
  voucherTagOffer: {
    backgroundColor: '#FFF2EB',
    borderWidth: 0.5,
    borderColor: '#FFD9C6',
  },
  percentBadge: {
    fontSize: 8.5,
    fontWeight: '800',
    color: BrandColors.primary,
    marginRight: 2,
  },
  voucherText: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  voucherTextDiscount: {
    color: BrandColors.primary,
  },
  voucherTextOffer: {
    color: BrandColors.primary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 3,
    marginTop: 1,
  },
  currencyPrefix: {
    fontSize: 11,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  priceAmount: {
    fontSize: 14.5,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  originalPrice: {
    fontSize: 9.5,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginLeft: 2,
  },
});
