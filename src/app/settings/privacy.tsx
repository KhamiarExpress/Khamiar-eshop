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

export default function PrivacyScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');

  const [profileVisibility, setProfileVisibility] = useState('Public');
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [personalizedAds, setPersonalizedAds] = useState(false);
  const [readReceipts, setReadReceipts] = useState(true);
  const [analyticsSharing, setAnalyticsSharing] = useState(false);

  const handleVisibilitySelect = () => {
    Alert.alert('Profile Visibility', 'Who can view your profile & public reviews:', [
      { text: 'Public (Everyone)', onPress: () => setProfileVisibility('Public') },
      { text: 'Members Only', onPress: () => setProfileVisibility('Members Only') },
      { text: 'Private (Only Me)', onPress: () => setProfileVisibility('Private') },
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
          <Text style={styles.headerTitle}>Privacy</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Section 1: Visibility */}
          <Text style={styles.sectionHeader}>Profile Visibility</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity style={styles.row} onPress={handleVisibilitySelect} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Who can view my profile</Text>
                <Text style={styles.rowSubLabel}>{profileVisibility}</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Show Active Status</Text>
                <Text style={styles.rowSubLabel}>
                  Allow sellers and friends to see when you are online
                </Text>
              </View>
              <Switch
                value={onlineStatus}
                onValueChange={setOnlineStatus}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>
          </View>

          {/* Section 2: Interactions & Messaging */}
          <Text style={styles.sectionHeader}>Messaging & Interactions</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Read Receipts</Text>
                <Text style={styles.rowSubLabel}>
                  Let customer support and sellers know when you have read messages
                </Text>
              </View>
              <Switch
                value={readReceipts}
                onValueChange={setReadReceipts}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.row} activeOpacity={0.7}>
              <View>
                <Text style={styles.rowLabel}>Blocked Accounts</Text>
                <Text style={styles.rowSubLabel}>0 accounts currently blocked</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Section 3: Data & Advertising */}
          <Text style={styles.sectionHeader}>Data & Advertising</Text>
          <View style={styles.cardGroup}>
            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Personalized Ads</Text>
                <Text style={styles.rowSubLabel}>
                  Receive product recommendations based on search history
                </Text>
              </View>
              <Switch
                value={personalizedAds}
                onValueChange={setPersonalizedAds}
                trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
                thumbColor={BrandColors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowLabel}>Share Usage Analytics</Text>
                <Text style={styles.rowSubLabel}>
                  Help improve Avex by anonymously sharing app performance logs
                </Text>
              </View>
              <Switch
                value={analyticsSharing}
                onValueChange={setAnalyticsSharing}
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
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
});