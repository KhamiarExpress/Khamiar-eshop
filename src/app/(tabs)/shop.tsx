import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandColors, BorderRadius, Spacing } from '@/constants/theme';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/EmptyState';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';
import { useShop } from '@/context/ShopContext';
import { CATEGORIES, Product } from '@/data/mockData';

export default function ShopScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const { products, wishlist, toggleWishlist } = useShop();

  const [categoryOverride, setCategoryOverride] = useState<string | null>(null);
  const selectedCategory = categoryOverride ?? (params.category || 'All');
  const setSelectedCategory = (cat: string) => setCategoryOverride(cat);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const onRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  };

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  const handleProductPress = (product: Product) => {
    router.push(`/product/${product.id}`);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Catalog</Text>
        <Text style={styles.headerSubtitle}>Discover trending styles & deals</Text>
      </View>

      {/* Category Pills Slider */}
      <View style={styles.categoryScrollWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}>
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === 'All' && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory('All')}
            activeOpacity={0.8}>
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === 'All' && styles.categoryChipTextActive,
              ]}>
              All
            </Text>
          </TouchableOpacity>

          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory.toLowerCase() === cat.name.toLowerCase();
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  isActive && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(cat.name)}
                activeOpacity={0.8}>
                <Text
                  style={[
                    styles.categoryChipText,
                    isActive && styles.categoryChipTextActive,
                  ]}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Products Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={BrandColors.primary}
            colors={[BrandColors.primary]}
          />
        }>
        {isRefreshing ? (
          <ProductGridSkeleton count={4} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon="tag"
            title={`No products in "${selectedCategory}"`}
            subtitle="We don't have any items listed under this category right now. Try exploring our other categories or check back soon!"
            actionText="Show All Products"
            onAction={() => setSelectedCategory('All')}
          />
        ) : (
          <View style={styles.grid}>
            {filteredProducts.map((product) => (
              <View key={product.id} style={styles.gridItem}>
                <ProductCard
                  product={product}
                  isFavorite={wishlist.includes(product.id)}
                  onToggleFavorite={toggleWishlist}
                  onPress={handleProductPress}
                />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  header: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
    marginBottom: Spacing.small,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  headerSubtitle: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  categoryScrollWrapper: {
    height: 48,
    marginBottom: Spacing.small,
  },
  categoryScroll: {
    paddingHorizontal: Spacing.regular,
    gap: 8,
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: 16,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryChipActive: {
    backgroundColor: BrandColors.primary,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  categoryChipTextActive: {
    color: BrandColors.white,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
    paddingBottom: Spacing.massive,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.medium,
  },
  gridItem: {
    width: '48.2%',
  },
});
