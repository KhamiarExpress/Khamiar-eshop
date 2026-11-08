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
import { useShop } from '@/context/ShopContext';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function AccountManagementScreen() {
  const router = useRouter();
  const { user, logout } = useShop();
  const goBack = useSafeBack('/settings');

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [biometricLogin, setBiometricLogin] = useState(true);

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your Avex account? This action is permanent and cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/(auth)/login');
          },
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
          <Text style={styles.headerTitle}>Account Management</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Security Status Banner */}
          <View style={styles.securityBanner}>
            <View style={styles.securityIconWrap}>
              <Ionicons
                name={twoFactorEnabled ? 'shield-checkmark' : 'shield-outline'}
                size={22}
                color={BrandColors.white}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.securityTitle}>
                {twoFactorEnabled ? 'Account Protected' : 'Account Partially Protected'}
              </Text>
              <Text style={styles.securitySubtitle}>
                {twoFactorEnabled
                  ? 'Your account has 2FA enabled.'
                  : 'Link a phone number and enable 2FA for maximum protection.'}
              </Text>
            </View>
          </View>

          {/* Section 1: Contact Information */}
          <Text style={styles.sectionHeader}>Profile & Contact Information</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity
              style={styles.row}
              onPress={() => router.push('/(tabs)/profile')}
              activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Profile Photo</Text>
                <Text style={styles.rowSubLabel}>Manage your account avatar</Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={[styles.badgeText, { color: BrandColors.primary }]}>
                  Change
                </Text>
                <Feather name="chevron-right" size={18} color="#9CA3AF" />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.row}
              onPress={() => router.push('/address/index')}
              activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Shipping Addresses</Text>
                <Text style={styles.rowSubLabel}>Manage delivery addresses & defaults</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.row} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Email</Text>
                <Text style={styles.rowSubLabel}>{user?.email || 'Not signed in'}</Text>
              </View>
              <View style={styles.rowRight}>
                <View style={styles.verifiedTag}>
                  <Text style={styles.verifiedText}>Verified</Text>
                </View>
                <Feather name="chevron-right" size={18} color="#9CA3AF" />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.row} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Phone Number</Text>
                <Text style={styles.rowSubLabel}>Not linked</Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={[styles.badgeText, { color: BrandColors.primary }]}>
                  Add Phone
                </Text>
                <Feather name="chevron-right" size={18} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Section 2: Security & Authentication */}
          <Text style={styles.sectionHeader}>Security & Login</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity
              style={styles.row}
              onPress={() => router.push('/(auth)/forgot-password')}
              activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Change Password</Text>
                <Text style={styles.rowSubLabel}>Last changed 3 months ago</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Two-Factor Authentication (2FA)</Text>
                <Text style={styles.rowSubLabel}>
                  Require an SMS OTP when logging in on new devices
                </Text>
              </View>
              <Switch
                value={twoFactorEnabled}
                onValueChange={setTwoFactorEnabled}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Biometric Unlock</Text>
                <Text style={styles.rowSubLabel}>Use fingerprint or Face ID to open Avex</Text>
              </View>
              <Switch
                value={biometricLogin}
                onValueChange={setBiometricLogin}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>
          </View>

          {/* Section 3: Danger Zone */}
          <Text style={styles.sectionHeader}>Account Actions</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity
              style={styles.row}
              onPress={handleDeleteAccount}
              activeOpacity={0.7}>
              <View>
                <Text style={[styles.rowLabel, { color: '#EF4444' }]}>Delete Account</Text>
                <Text style={styles.rowSubLabel}>
                  Permanently erase your account, points & order history
                </Text>
              </View>
              <Feather name="chevron-right" size={18} color="#EF4444" />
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
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    padding: Spacing.regular,
    gap: 12,
    marginBottom: Spacing.small,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  securityIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  securityTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  securitySubtitle: {
    fontSize: 12,
    color: '#767676',
    marginTop: 2,
    lineHeight: 16,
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
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  verifiedTag: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
});