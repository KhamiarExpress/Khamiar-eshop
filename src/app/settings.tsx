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

export default function SettingsScreen() {
  const router = useRouter();

  // Interactive toggle states (using brand Avex Orange for active state)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [themeModeDark, setThemeModeDark] = useState(false);
  const [smsNotification, setSmsNotification] = useState(false);
  const [videoQuality, setVideoQuality] = useState('Auto');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  const handleVideoQualitySelect = () => {
    Alert.alert(
      'Video Quality',
      'Select default video playback resolution across feeds and product details:',
      [
        { text: 'Auto (Recommended)', onPress: () => setVideoQuality('Auto') },
        { text: '1080p Full HD', onPress: () => setVideoQuality('1080p') },
        { text: '720p HD', onPress: () => setVideoQuality('720p') },
        { text: 'Data Saver (480p)', onPress: () => setVideoQuality('Data Saver') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear temporary files and cached media. Saved login and cart items will remain intact.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Now',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Cache Cleared', 'Successfully freed up 142.8 MB of cached storage.');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header using product-card light grey (#F6F6F8) */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <View style={styles.headerRow}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={handleBack}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color="#1A1A1A" />
          </TouchableOpacity>

          {/* Screen Title */}
          <Text style={styles.headerTitle}>Setting</Text>

          {/* Notification Bell with Orange Dot */}
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={() => router.push('/settings/help-support')}
            activeOpacity={0.8}
            accessibilityLabel="Notifications">
            <Ionicons name="notifications-outline" size={20} color="#1A1A1A" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* White Sheet with Rounded Top Corners */}
      <View style={styles.sheetContainer}>
        {/* Subtle Top Handle Pill */}
        <View style={styles.handleContainer}>
          <View style={styles.handlePill} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Group 1: Account & Privacy */}
          <View style={styles.cardGroup}>
            <SettingRow
              label="Preferences"
              onPress={() => router.push('/settings/preferences')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="Privacy"
              onPress={() => router.push('/settings/privacy')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="Account Management"
              badge="Unprotected"
              badgeColor={BrandColors.primary}
              onPress={() => router.push('/settings/account-management')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="Search History"
              onPress={() => router.push('/settings/search-history')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="List Project"
              isLast
              onPress={() => router.push('/(tabs)/shop')}
            />
          </View>

          {/* Group 2: App Controls & Toggles */}
          <View style={styles.cardGroup}>
            {/* Notification Switch (Avex Orange active state) */}
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Notification</Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{
                  false: '#E5E7EB',
                  true: BrandColors.primary,
                }}
                thumbColor={BrandColors.white}
                ios_backgroundColor="#E5E7EB"
              />
            </View>

            <View style={styles.divider} />

            <SettingRow
              label="Video Quality"
              valueText={videoQuality}
              onPress={handleVideoQualitySelect}
            />

            <View style={styles.divider} />

            <SettingRow
              label="Material Library"
              onPress={() => router.push('/settings/material-library')}
            />

            <View style={styles.divider} />

            {/* Theme Mode Switch (Avex Orange active state) */}
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Theme mode</Text>
              <Switch
                value={themeModeDark}
                onValueChange={setThemeModeDark}
                trackColor={{
                  false: '#E5E7EB',
                  true: BrandColors.primary,
                }}
                thumbColor={BrandColors.white}
                ios_backgroundColor="#E5E7EB"
              />
            </View>

            <View style={styles.divider} />

            <SettingRow
              label="Sensitive Content Preferences"
              isLast
              onPress={() => router.push('/settings/sensitive-content')}
            />
          </View>

          {/* Group 3: Support, About & Utilities */}
          <View style={styles.cardGroup}>
            <SettingRow
              label="Fun VisionChst"
              onPress={() => router.push('/settings/help-support')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="About Us"
              onPress={() => router.push('/settings/about')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="Scan QR Code"
              onPress={() => router.push('/settings/scan-qr')}
            />
            <View style={styles.divider} />
            <SettingRow
              label="Accessibility"
              onPress={() => router.push('/settings/accessibility')}
            />
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text style={styles.rowLabel}>SMS Notification</Text>
              <Switch
                value={smsNotification}
                onValueChange={setSmsNotification}
                trackColor={{
                  false: '#E5E7EB',
                  true: BrandColors.primary,
                }}
                thumbColor={BrandColors.white}
                ios_backgroundColor="#E5E7EB"
              />
            </View>
          </View>

          {/* Group 4: Secondary Action */}
          <View style={styles.cardGroup}>
            <SettingRow label="Clear Cache" isLast onPress={handleClearCache} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

interface SettingRowProps {
  label: string;
  badge?: string;
  badgeColor?: string;
  valueText?: string;
  isLast?: boolean;
  onPress?: () => void;
}

function SettingRow({
  label,
  badge,
  badgeColor = BrandColors.primary,
  valueText,
  onPress,
}: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.65}>
      <Text style={styles.rowLabel}>{label}</Text>

      <View style={styles.rowRight}>
        {badge && (
          <Text style={[styles.badgeText, { color: badgeColor }]}>{badge}</Text>
        )}
        {valueText && <Text style={styles.valueText}>{valueText}</Text>}
        <Feather name="chevron-right" size={18} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.cardGray,
  },
  headerSafeArea: {
    backgroundColor: BrandColors.cardGray,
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
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECECEC',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: BrandColors.primary,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: -0.2,
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handlePill: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E7EB',
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingBottom: Platform.select({ ios: 40, android: 50 }),
    gap: Spacing.medium,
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
    paddingVertical: 15,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  valueText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
});