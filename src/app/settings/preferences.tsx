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
import { Feather } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function PreferencesScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');

  const [selectedLanguage, setSelectedLanguage] = useState('English (US)');
  const [selectedCurrency, setSelectedCurrency] = useState('TZS (TSh)');
  const [autoPlayVideos, setAutoPlayVideos] = useState<'wifi' | 'always' | 'never'>('wifi');
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);

  const handleLanguageSelect = () => {
    Alert.alert('Language', 'Choose your app display language:', [
      { text: 'English (US)', onPress: () => setSelectedLanguage('English (US)') },
      { text: 'Swahili (Kiswahili)', onPress: () => setSelectedLanguage('Swahili') },
      { text: 'Français (French)', onPress: () => setSelectedLanguage('Français') },
      { text: 'Español (Spanish)', onPress: () => setSelectedLanguage('Español') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleCurrencySelect = () => {
    Alert.alert('Currency', 'Choose preferred pricing currency:', [
      { text: 'TZS (TSh)', onPress: () => setSelectedCurrency('TZS (TSh)') },
      { text: 'USD ($)', onPress: () => setSelectedCurrency('USD ($)') },
      { text: 'EUR (€)', onPress: () => setSelectedCurrency('EUR (€)') },
      { text: 'KES (KSh)', onPress: () => setSelectedCurrency('KES (KSh)') },
      { text: 'Cancel', style: 'cancel' },
    ]);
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
          <Text style={styles.headerTitle}>Preferences</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Section 1: Regional & Language */}
          <Text style={styles.sectionHeader}>Regional Settings</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity style={styles.row} onPress={handleLanguageSelect} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Language</Text>
                <Text style={styles.rowSubLabel}>{selectedLanguage}</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.row} onPress={handleCurrencySelect} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Currency</Text>
                <Text style={styles.rowSubLabel}>{selectedCurrency}</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.row} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Country / Region</Text>
                <Text style={styles.rowSubLabel}>United States</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Section 2: Media Playback */}
          <Text style={styles.sectionHeader}>Media Playback</Text>
          <View style={styles.cardGroup}>
            <Text style={[styles.rowLabel, { paddingTop: 14, paddingHorizontal: 14 }]}>
              Auto-Play Product Videos
            </Text>
            <View style={styles.radioGroup}>
              {(['wifi', 'always', 'never'] as const).map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.radioRow}
                  onPress={() => setAutoPlayVideos(option)}
                  activeOpacity={0.7}>
                  <Text style={styles.radioLabel}>
                    {option === 'wifi'
                      ? 'Wi-Fi Only (Recommended)'
                      : option === 'always'
                      ? 'Wi-Fi and Cellular'
                      : 'Never Auto-Play'}
                  </Text>
                  <View
                    style={[
                      styles.radioCircle,
                      autoPlayVideos === option && styles.radioCircleActive,
                    ]}>
                    {autoPlayVideos === option && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Section 3: App Feedback */}
          <Text style={styles.sectionHeader}>Feedback & Sound</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View>
                <Text style={styles.rowLabel}>Haptic Feedback</Text>
                <Text style={styles.rowSubLabel}>Vibrate on actions and taps</Text>
              </View>
              <Switch
                value={hapticFeedback}
                onValueChange={setHapticFeedback}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View>
                <Text style={styles.rowLabel}>In-App Sounds</Text>
                <Text style={styles.rowSubLabel}>Sound effects on order success</Text>
              </View>
              <Switch
                value={soundEffects}
                onValueChange={setSoundEffects}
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