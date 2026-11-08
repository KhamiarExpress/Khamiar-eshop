import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandColors, BorderRadius, Spacing } from '@/constants/theme';
import { SearchBar } from '@/components/SearchBar';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/EmptyState';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/data/mockData';

const POPULAR_SEARCHES = ['Nike Air Max', 'Winter Jacket', 'Swimsuits', 'Smart Watch', 'Denim', 'Hoodie'];

export default function SearchScreen() {
  const router = useRouter();
  const { products, wishlist, toggleWishlist } = useShop();
  const [query, setQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const onRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  };

  const searchResults = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : products;

  const handleProductPress = (product: Product) => {
    router.push(`/product/${product.id}`);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search Products</Text>
      </View>

      <View style={styles.searchContainer}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search brands, clothes, gadgets..."
        />
      </View>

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
        {/* Popular Tags */}
        <View style={styles.tagsContainer}>
          <Text style={styles.tagsHeading}>Popular Searches</Text>
          <View style={styles.tagsWrapper}>
            {POPULAR_SEARCHES.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[
                  styles.tagPill,
                  query === tag && styles.tagPillActive,
                ]}
                onPress={() => setQuery(tag === query ? '' : tag)}
                activeOpacity={0.8}>
                <Text
                  style={[
                    styles.tagText,
                    query === tag && styles.tagTextActive,
                  ]}>
                  {tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Results */}
        <View style={styles.resultsSection}>
          {isRefreshing ? (
            <ProductGridSkeleton count={4} />
          ) : searchResults.length === 0 ? (
            <EmptyState
              icon="search"
              title={`No results for "${query}"`}
              subtitle="We couldn't find any products matching your search term. Check your spelling or try searching for another style or brand."
              actionText="Clear Search"
              onAction={() => setQuery('')}
            />
          ) : (
            <>
              <Text style={styles.resultsCount}>
                {searchResults.length} {searchResults.length === 1 ? 'item' : 'items'} found
              </Text>

              <View style={styles.grid}>
                {searchResults.map((product) => (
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
            </>
          )}
        </View>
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
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  searchContainer: {
    paddingHorizontal: Spacing.regular,
    marginBottom: Spacing.small,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingBottom: Spacing.massive,
  },
  tagsContainer: {
    marginVertical: Spacing.small,
  },
  tagsHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
    marginBottom: Spacing.small,
  },
  tagsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagPillActive: {
    backgroundColor: BrandColors.primary,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: BrandColors.heading,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  tagTextActive: {
    color: BrandColors.white,
  },
  resultsSection: {
    marginTop: Spacing.regular,
  },
  resultsCount: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    marginBottom: Spacing.medium,
    fontWeight: '500',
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
