import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing } from '@/constants/theme';
import { CATEGORIES, CategoryItem } from '@/data/mockData';

interface CategoryListProps {
  onSelectCategory?: (category: CategoryItem) => void;
  onSeeAll?: () => void;
}

export function CategoryList({ onSelectCategory, onSeeAll }: CategoryListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Category</Text>
        <TouchableOpacity style={styles.seeAllButton} onPress={onSeeAll} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>See All</Text>
          <Feather name="arrow-right" size={14} color={BrandColors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.pillCard}
            onPress={() => onSelectCategory?.(item)}
            activeOpacity={0.8}>
            <Image source={{ uri: item.image }} style={styles.categoryImage} />
            <View style={styles.textContainer}>
              <Text style={styles.categoryName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.startingPrice} numberOfLines={1}>
                {item.startingPrice}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.medium,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.medium,
    paddingHorizontal: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.primary,
  },
  scrollContent: {
    gap: Spacing.medium,
    paddingRight: Spacing.small,
  },
  pillCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.lightGray,
    borderRadius: BorderRadius.full,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: Spacing.regular,
    gap: 10,
  },
  categoryImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.border,
  },
  textContainer: {
    justifyContent: 'center',
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  startingPrice: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
});
