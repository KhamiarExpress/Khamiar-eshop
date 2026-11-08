import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function SearchHistoryScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');

  const [autoSaveSearches, setAutoSaveSearches] = useState(true);
  const [trendSuggestions, setTrendSuggestions] = useState(true);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Wireless Noise-Cancelling Headphones',
    'Minimalist Leather Backpack',
    'Smart Fitness Tracker Watch',
    'Ceramic Pour-Over Coffee Dripper',
    'Mechanical Gaming Keyboard',
  ]);

  const handleRemoveItem = (index: number) => {
    setRecentSearches((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear Search History',
      'Are you sure you want to delete all recent search queries?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => setRecentSearches([]),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Dark Header */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={goBack}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color={BrandColors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search History</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Controls */}
          <Text style={styles.sectionHeader}>History Preferences</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Save Search History</Text>
                <Text style={styles.rowSubLabel}>Keep record of past searches</Text>
              </View>
              <Switch
                value={autoSaveSearches}
                onValueChange={setAutoSaveSearches}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Trending Search Suggestions</Text>
                <Text style={styles.rowSubLabel}>
                  Display popular trending items on the search screen
                </Text>
              </View>
              <Switch
                value={trendSuggestions}
                onValueChange={setTrendSuggestions}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>
          </View>

          {/* Recent Searches List */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeader}>Recent Searches</Text>
            {recentSearches.length > 0 && (
              <TouchableOpacity onPress={handleClearAll} activeOpacity={0.7}>
                <Text style={styles.clearAllBtn}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.cardGroup}>
            {recentSearches.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="search-outline" size={36} color="#D1D5DB" />
                <Text style={styles.emptyText}>No recent search history</Text>
              </View>
            ) : (
              recentSearches.map((term, index) => (
                <React.Fragment key={term}>
                  <View style={styles.historyRow}>
                    <View style={styles.historyLeft}>
                      <Feather name="clock" size={16} color="#9CA3AF" />
                      <Text style={styles.historyText} numberOfLines={1}>
                        {term}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleRemoveItem(index)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      activeOpacity={0.6}>
                      <Feather name="x" size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                  </View>
                  {index < recentSearches.length - 1 && <View style={styles.divider} />}
                </React.Fragment>
              ))
            )}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
  },
  headerSafeArea: {
    backgroundColor: '#121214',
    paddingBottom: Spacing.medium,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
  },
  headerCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F1F24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: -0.2,
  },
  headerSpacer: {
    width: 40,
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.large,
    paddingBottom: Platform.select({ ios: 40, android: 50 }),
    gap: Spacing.small,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.medium,
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  clearAllBtn: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  cardGroup: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    paddingHorizontal: Spacing.regular,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  rowSubLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 2,
    fontWeight: '500',
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 12,
  },
  historyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    gap: 8,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
  },
});