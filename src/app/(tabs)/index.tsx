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
import { Feather } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { HomeHeader } from '@/components/HomeHeader';
import { SearchBar } from '@/components/SearchBar';
import { PromoBanner } from '@/components/PromoBanner';
import { CategoryList } from '@/components/CategoryList';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/EmptyState';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';
import { useShop } from '@/context/ShopContext';
import { CategoryItem, Product } from '@/data/mockData';

export default function HomeScreen() {
  const router = useRouter();
  const { products, wishlist, toggleWishlist, cartCount } = useShop();
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const onRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleProductPress = (product: Product) => {
    router.push(`/product/${product.id}`);
  };

  const handleCategoryPress = (category: CategoryItem) => {
    router.push({
      pathname: '/(tabs)/shop',
      params: { category: category.name },
    });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeContainer}>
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
        {/* Top Header */}
        <HomeHeader
          cartCount={cartCount}
          onCartPress={() => router.push('/cart')}
          onNotificationPress={() => router.push('/settings/help-support')}
          onProfilePress={() => router.push('/(tabs)/profile')}
        />

        {/* Search & Filter Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFilterPress={() => router.push('/(tabs)/search')}
        />

        {/* Promo Hero Banner Carousel */}
        <PromoBanner
          onPress={(item) => {
            if (item?.targetRoute) {
              router.push(item.targetRoute as any);
            } else {
              router.push('/(tabs)/shop');
            }
          }}
        />

        {/* Horizontal Category List */}
        <CategoryList
          onSelectCategory={handleCategoryPress}
          onSeeAll={() => router.push('/(tabs)/shop')}
        />

        {/* Popular Products Section */}
        <View style={styles.popularSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Product</Text>
            <TouchableOpacity
              style={styles.seeAllBtn}
              onPress={() => router.push('/(tabs)/shop')}
              activeOpacity={0.7}>
              <Text style={styles.seeAllText}>See All</Text>
              <Feather name="arrow-right" size={14} color={BrandColors.primary} />
            </TouchableOpacity>
          </View>

          {/* 2-Column Product Grid */}
          {isRefreshing ? (
            <ProductGridSkeleton count={4} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              icon="search"
              title="No products found"
              subtitle={`We couldn't find any products matching "${searchQuery}".`}
              actionText="Clear Search"
              onAction={() => setSearchQuery('')}
            />
          ) : (
            <View style={styles.gridContainer}>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingBottom: Spacing.extraLarge,
  },
  popularSection: {
    marginTop: Spacing.medium,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.medium,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.primary,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.medium,
  },
  gridItem: {
    width: '48.2%',
  },
});
