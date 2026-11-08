import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function MaterialLibraryScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');

  const [cacheSize, setCacheSize] = useState('142.8 MB');
  const [clearing, setClearing] = useState(false);

  const handleClear = () => {
    setClearing(true);
    setTimeout(() => {
      setCacheSize('0.0 MB');
      setClearing(false);
      Alert.alert('Cache Cleared', '142.8 MB of cached product images and videos were cleared.');
    }, 1200);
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
          <Text style={styles.headerTitle}>Material Library</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Storage Meter Card */}
          <View style={styles.meterCard}>
            <View style={styles.meterHeader}>
              <View>
                <Text style={styles.meterTitle}>Storage Usage</Text>
                <Text style={styles.meterSubtitle}>Avex Cached Assets</Text>
              </View>
              <Text style={styles.meterTotal}>{cacheSize}</Text>
            </View>

            {/* Visual Bar */}
            <View style={styles.barTrack}>
              <View style={[styles.barFillOrange, { width: cacheSize === '0.0 MB' ? '0%' : '65%' }]} />
              <View style={[styles.barFillYellow, { width: cacheSize === '0.0 MB' ? '0%' : '20%' }]} />
            </View>

            <View style={styles.legendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: BrandColors.primary }]} />
                <Text style={styles.legendText}>Product Images</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#FBBF24' }]} />
                <Text style={styles.legendText}>Video Previews</Text>
              </View>
            </View>
          </View>

          {/* Section 1: Cached Materials */}
          <Text style={styles.sectionHeader}>Cached Materials</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View style={styles.materialLeft}>
                <Ionicons name="images-outline" size={20} color={BrandColors.primary} />
                <View>
                  <Text style={styles.rowLabel}>High-Res Images</Text>
                  <Text style={styles.rowSubLabel}>Product thumbnail & gallery cache</Text>
                </View>
              </View>
              <Text style={styles.sizeText}>{cacheSize === '0.0 MB' ? '0 MB' : '98.4 MB'}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={styles.materialLeft}>
                <Ionicons name="videocam-outline" size={20} color="#FBBF24" />
                <View>
                  <Text style={styles.rowLabel}>Short Video Clips</Text>
                  <Text style={styles.rowSubLabel}>Auto-played feed reels</Text>
                </View>
              </View>
              <Text style={styles.sizeText}>{cacheSize === '0.0 MB' ? '0 MB' : '44.4 MB'}</Text>
            </View>
          </View>

          {/* Section 2: Clear Action */}
          <Text style={styles.sectionHeader}>Manage Storage</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity
              style={styles.row}
              onPress={handleClear}
              activeOpacity={0.7}
              disabled={clearing || cacheSize === '0.0 MB'}>
              <View>
                <Text style={[styles.rowLabel, { color: BrandColors.primary }]}>
                  Clean Media Cache
                </Text>
                <Text style={styles.rowSubLabel}>
                  Free up phone storage without deleting saved preferences
                </Text>
              </View>
              {clearing ? (
                <ActivityIndicator size="small" color={BrandColors.primary} />
              ) : (
                <Feather name="trash-2" size={18} color={BrandColors.primary} />
              )}
            </TouchableOpacity>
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
  meterCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    padding: Spacing.regular,
    marginBottom: Spacing.small,
  },
  meterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  meterTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  meterSubtitle: {
    fontSize: 12,
    color: '#767676',
    marginTop: 2,
  },
  meterTotal: {
    fontSize: 20,
    fontWeight: '900',
    color: BrandColors.primary,
  },
  barTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E5E7EB',
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 12,
  },
  barFillOrange: {
    height: '100%',
    backgroundColor: BrandColors.primary,
  },
  barFillYellow: {
    height: '100%',
    backgroundColor: '#FBBF24',
  },
  legendRow: {
    flexDirection: 'row',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: '#767676',
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: Spacing.small,
    marginBottom: 4,
    paddingLeft: 4,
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
  materialLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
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
  sizeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
});