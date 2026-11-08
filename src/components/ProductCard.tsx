import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Product } from '@/data/mockData';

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
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product)}
      activeOpacity={0.88}>
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={2}>
          {product.name}
        </Text>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onToggleFavorite(product.id)}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          {isFavorite ? (
            <Ionicons name="heart" size={19} color={BrandColors.primary} />
          ) : (
            <Feather name="heart" size={18} color={BrandColors.primary} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        {product.originalPrice && (
          <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    justifyContent: 'space-between',
    minHeight: 200,
    ...Shadows.soft,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.small,
  },
  title: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    lineHeight: 18,
    marginRight: 6,
  },
  favoriteButton: {
    padding: 2,
  },
  imageWrapper: {
    width: '100%',
    height: 125,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    backgroundColor: BrandColors.white,
    marginVertical: Spacing.small,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 2,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  originalPrice: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    textDecorationLine: 'line-through',
  },
});
