import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Shadows } from '@/constants/theme';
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
  const is1111Sale = product.badgeText === '11.11 Sale';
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

        {/* 11.11 Sale Ribbon at bottom of image */}
        {is1111Sale && (
          <View style={styles.saleRibbon}>
            <Text style={styles.saleRibbonText}>11.11 Sale</Text>
          </View>
        )}

        {/* Floating Wishlist Heart */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onToggleFavorite(product.id)}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          {isFavorite ? (
            <Ionicons name="heart" size={17} color={BrandColors.primary} />
          ) : (
            <Feather name="heart" size={16} color="#4B5563" />
          )}
        </TouchableOpacity>
      </View>

      {/* Product Information */}
      <View style={styles.contentContainer}>
        {/* Title with Choice Badge */}
        <View style={styles.titleRow}>
          {isChoice && (
            <View style={styles.choiceBadge}>
              <Text style={styles.choiceBadgeText}>Choice</Text>
            </View>
          )}
          <Text style={styles.title} numberOfLines={2}>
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
          <Ionicons name="star" size={11} color="#FFB800" style={styles.starIcon} />
          <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
          <Text style={styles.reviewCountText}>({product.reviewsCount})</Text>
        </View>

        {/* Voucher / Discount Tag */}
        {product.voucherText && (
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
                  size={10}
                  color="#E11D48"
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
        )}

        {/* Price Row */}
        <View style={styles.priceRow}>
          <Text style={styles.currencyPrefix}>TSh</Text>
          <Text style={styles.priceAmount}>
            {Math.round(product.price).toLocaleString('en-US')}
          </Text>
        </View>

        {/* Original Price & Discount Percent Strikethrough */}
        {product.originalPrice && (
          <View style={styles.originalPriceRow}>
            <Text style={styles.originalPrice}>
              {formatTSh(product.originalPrice)}
            </Text>
            {product.discountPercent && (
              <Text style={styles.discountPercentBadge}>
                -{product.discountPercent}%
              </Text>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: BrandColors.white,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECECEF',
    ...Shadows.soft,
  },
  imageContainer: {
    width: '100%',
    height: 145,
    backgroundColor: '#F5F5F7',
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
    backgroundColor: '#FF2442',
    paddingVertical: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saleRibbonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  contentContainer: {
    padding: 10,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 5,
    minHeight: 34,
  },
  choiceBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 1,
  },
  choiceBadgeText: {
    color: '#111827',
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: BrandColors.heading,
    lineHeight: 17,
  },
  socialProofRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  soldCountText: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  dividerDot: {
    fontSize: 10,
    color: '#D1D5DB',
    marginHorizontal: 4,
  },
  starIcon: {
    marginRight: 2,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1F2937',
  },
  reviewCountText: {
    fontSize: 10.5,
    color: '#9CA3AF',
    marginLeft: 2,
  },
  voucherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  voucherTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  voucherTagDiscount: {
    backgroundColor: '#FFF1F2',
    borderWidth: 0.5,
    borderColor: '#FECDD3',
  },
  voucherTagOffer: {
    backgroundColor: '#FFF1F2',
    borderWidth: 0.5,
    borderColor: '#FDA4AF',
  },
  percentBadge: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#E11D48',
    marginRight: 3,
  },
  voucherText: {
    fontSize: 10,
    fontWeight: '700',
  },
  voucherTextDiscount: {
    color: '#E11D48',
  },
  voucherTextOffer: {
    color: '#E11D48',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 3,
  },
  currencyPrefix: {
    fontSize: 12,
    fontWeight: '800',
    color: BrandColors.heading,
    marginRight: 2,
  },
  priceAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  originalPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -2,
  },
  originalPrice: {
    fontSize: 11,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  discountPercentBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EF4444',
  },
});
