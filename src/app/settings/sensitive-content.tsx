import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function SensitiveContentScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');

  const [filterLevel, setFilterLevel] = useState<'standard' | 'less' | 'strict'>('standard');
  const [blurThumbnails, setBlurThumbnails] = useState(true);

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
          <Text style={styles.headerTitle}>Sensitive Content</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Info Banner */}
          <View style={styles.infoBanner}>
            <Ionicons name="eye-outline" size={24} color={BrandColors.primary} />
            <Text style={styles.infoText}>
              Adjust how products and user reviews with age-restricted or sensitive imagery are
              displayed while browsing Avex.
            </Text>
          </View>

          {/* Section 1: Filter Level */}
          <Text style={styles.sectionHeader}>Filtering Strictness</Text>
          <View style={styles.cardGroup}>
            {[
              {
                id: 'standard',
                title: 'Standard (Recommended)',
                desc: 'You may see some sensitive products if explicitly searched for.',
              },
              {
                id: 'less',
                title: 'Show More',
                desc: 'See all items without automated filtration.',
              },
              {
                id: 'strict',
                title: 'Strict (Limit All)',
                desc: 'Hides all sensitive products and reviews from feeds and search.',
              },
            ].map((option, idx) => (
              <React.Fragment key={option.id}>
                <TouchableOpacity
                  style={styles.optionRow}
                  onPress={() => setFilterLevel(option.id as any)}
                  activeOpacity={0.7}>
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.optionTitle}>{option.title}</Text>
                    <Text style={styles.optionDesc}>{option.desc}</Text>
                  </View>
                  <View
                    style={[
                      styles.radioCircle,
                      filterLevel === option.id && styles.radioCircleActive,
                    ]}>
                    {filterLevel === option.id && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
                {idx < 2 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>

          {/* Section 2: Blur Controls */}
          <Text style={styles.sectionHeader}>Display Controls</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Blur Sensitive Media</Text>
                <Text style={styles.rowSubLabel}>
                  Add a blur overlay with a warning prompt before opening
                </Text>
              </View>
              <Switch
                value={blurThumbnails}
                onValueChange={setBlurThumbnails}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>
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
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFF2EB',
    borderRadius: 20,
    padding: Spacing.regular,
    marginBottom: Spacing.small,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#767676',
    lineHeight: 18,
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
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  optionDesc: {
    fontSize: 12,
    color: '#767676',
    marginTop: 2,
    lineHeight: 16,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleActive: {
    borderColor: BrandColors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BrandColors.primary,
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
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
});