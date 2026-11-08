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
import { Feather } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function AccessibilityScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');

  const [textSize, setTextSize] = useState<'default' | 'large' | 'xlarge'>('default');
  const [highContrast, setHighContrast] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [boldText, setBoldText] = useState(false);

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
          <Text style={styles.headerTitle}>Accessibility</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Live Preview Card */}
          <Text style={styles.sectionHeader}>Preview</Text>
          <View style={styles.previewCard}>
            <Text
              style={[
                styles.previewHeading,
                textSize === 'large' && { fontSize: 18 },
                textSize === 'xlarge' && { fontSize: 20 },
                boldText && { fontWeight: '900' },
              ]}>
              Avex Smart Commerce
            </Text>
            <Text
              style={[
                styles.previewBody,
                textSize === 'large' && { fontSize: 15 },
                textSize === 'xlarge' && { fontSize: 17 },
                boldText && { fontWeight: '700' },
              ]}>
              This is how product titles and descriptions will appear across Avex based on your
              accessibility preferences.
            </Text>
          </View>

          {/* Section 1: Vision & Display */}
          <Text style={styles.sectionHeader}>Display & Text Size</Text>
          <View style={styles.cardGroup}>
            <Text style={[styles.rowLabel, { paddingTop: 14, paddingHorizontal: 14 }]}>
              Text Size
            </Text>
            <View style={styles.radioGroup}>
              {(['default', 'large', 'xlarge'] as const).map((size) => (
                <TouchableOpacity
                  key={size}
                  style={styles.radioRow}
                  onPress={() => setTextSize(size)}
                  activeOpacity={0.7}>
                  <Text style={styles.radioLabel}>
                    {size === 'default'
                      ? 'Default (Standard)'
                      : size === 'large'
                      ? 'Large (Comfortable)'
                      : 'Extra Large'}
                  </Text>
                  <View
                    style={[
                      styles.radioCircle,
                      textSize === size && styles.radioCircleActive,
                    ]}>
                    {textSize === size && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Bold Text</Text>
                <Text style={styles.rowSubLabel}>Make text more legible and prominent</Text>
              </View>
              <Switch
                value={boldText}
                onValueChange={setBoldText}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>High Contrast Mode</Text>
                <Text style={styles.rowSubLabel}>Increase contrast between text and backgrounds</Text>
              </View>
              <Switch
                value={highContrast}
                onValueChange={setHighContrast}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>
          </View>

          {/* Section 2: Motion */}
          <Text style={styles.sectionHeader}>Motion & Effects</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Reduce Motion</Text>
                <Text style={styles.rowSubLabel}>
                  Diminish carousel sliding transitions and confetti animations
                </Text>
              </View>
              <Switch
                value={reduceMotion}
                onValueChange={setReduceMotion}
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
  previewCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    padding: Spacing.regular,
    marginBottom: Spacing.small,
  },
  previewHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  previewBody: {
    fontSize: 13,
    color: '#767676',
    marginTop: 4,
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
  radioGroup: {
    paddingVertical: 8,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  radioLabel: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '600',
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
});