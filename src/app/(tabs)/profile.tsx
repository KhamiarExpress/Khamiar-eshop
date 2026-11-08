import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { USER_PROFILE } from '@/data/mockData';
import { useShop } from '@/context/ShopContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useShop();

  const handleLogout = () => {
    logout();
    router.push('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Dark Header matching the reference design (#121214) */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        {/* Navigation Bar */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={() => router.replace('/(tabs)')}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color={BrandColors.white} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Account</Text>

          <TouchableOpacity
            style={styles.headerCircleBtn}
            activeOpacity={0.8}
            accessibilityLabel="Notifications">
            <Ionicons name="notifications-outline" size={20} color={BrandColors.white} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        {/* User Avatar, Name & Email */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: user?.avatar || USER_PROFILE.avatar }}
              style={styles.avatar}
            />
            {/* Camera badge badge icon overlapping bottom-right of avatar */}
            <TouchableOpacity
              style={styles.cameraBadge}
              activeOpacity={0.85}
              accessibilityLabel="Change photo">
              <Feather name="camera" size={13} color={BrandColors.white} />
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>{user?.name || 'Marie T Wiedman'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'Marie@gmail.com'}</Text>
        </View>
      </SafeAreaView>

      {/* White Sheet with Rounded Top Corners */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Group 1: Wallet */}
          <View style={styles.cardGroup}>
            <AccountRow
              icon={<Ionicons name="wallet-outline" size={19} color="#1A1A1A" />}
              label="Wallet"
              onPress={() => {}}
            />
          </View>

          {/* Group 2: Profile & Activities */}
          <View style={styles.cardGroup}>
            <AccountRow
              icon={<Feather name="edit-3" size={18} color="#1A1A1A" />}
              label="Edit Profile"
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="slash" size={18} color="#1A1A1A" />}
              label="View Blocked Users"
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="check-square" size={18} color="#1A1A1A" />}
              label="Task Center"
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="grid" size={18} color="#1A1A1A" />}
              label="Activities"
              onPress={() => {}}
            />
          </View>

          {/* Group 3: Settings, VIP Level, Favorites, Downloads */}
          <View style={styles.cardGroup}>
            <AccountRow
              icon={<Feather name="settings" size={18} color="#1A1A1A" />}
              label="Settings"
              onPress={() => router.push('/settings')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="shield" size={18} color="#1A1A1A" />}
              label="Level"
              badge="Gold"
              badgeColor={BrandColors.primary}
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="heart" size={18} color="#1A1A1A" />}
              label="Favorites"
              onPress={() => router.push('/(tabs)/shop')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="download" size={18} color="#1A1A1A" />}
              label="Downloads"
              onPress={() => {}}
            />
          </View>

          {/* Group 4: Logout Action */}
          <View style={styles.cardGroup}>
            <AccountRow
              icon={<Feather name="log-out" size={18} color="#EF4444" />}
              label="Logout"
              labelColor="#EF4444"
              iconBgColor="#FEE2E2"
              onPress={handleLogout}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

interface AccountRowProps {
  icon: React.ReactNode;
  label: string;
  labelColor?: string;
  badge?: string;
  badgeColor?: string;
  iconBgColor?: string;
  onPress?: () => void;
}

function AccountRow({
  icon,
  label,
  labelColor = '#1A1A1A',
  badge,
  badgeColor = BrandColors.primary,
  iconBgColor = '#ECECED',
  onPress,
}: AccountRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.65}>
      <View style={styles.rowLeft}>
        <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
          {icon}
        </View>
        <Text style={[styles.rowLabel, { color: labelColor }]}>{label}</Text>
      </View>

      <View style={styles.rowRight}>
        {badge && (
          <Text style={[styles.badgeText, { color: badgeColor }]}>{badge}</Text>
        )}
        <Feather name="chevron-right" size={18} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
  },
  headerSafeArea: {
    backgroundColor: '#121214',
    paddingBottom: Spacing.large,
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
    borderWidth: 1,
    borderColor: '#121214',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: -0.2,
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: Spacing.medium,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: Spacing.small,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#2A2A30',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1F1F24',
    borderWidth: 2,
    borderColor: '#121214',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: -0.3,
  },
  userEmail: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 3,
    fontWeight: '500',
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
    paddingBottom: Platform.select({ ios: 110, android: 120 }),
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
    paddingVertical: 14,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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