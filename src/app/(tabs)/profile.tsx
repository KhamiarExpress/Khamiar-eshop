import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { BrandColors, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';

function getInitials(name?: string): string {
  if (!name) return 'EH';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, updateAvatar, orders, wishlist } = useShop();
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  const isLoggedIn = !!user && !!user.isLoggedIn;
  const hasCustomPhoto =
    !!user?.avatar &&
    !user.avatar.includes('ui-avatars.com') &&
    !user.avatar.includes('photo-1534528741775');

  const handleAvatarPress = () => {
    setIsPickerVisible(true);
  };

  const handleChooseFromGallery = async () => {
    setIsPickerVisible(false);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setIsUploading(true);
        await updateAvatar(result.assets[0].uri);
        setIsUploading(false);
      }
    } catch (err) {
      setIsUploading(false);
      console.error('Gallery picker error:', err);
      Alert.alert('Error', 'Unable to select image. Please try again.');
    }
  };

  const handleTakePhoto = async () => {
    setIsPickerVisible(false);
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Camera Permission Required',
          'Please allow camera access in your system settings to capture a profile photo.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setIsUploading(true);
        await updateAvatar(result.assets[0].uri);
        setIsUploading(false);
      }
    } catch (err) {
      setIsUploading(false);
      console.error('Camera picker error:', err);
      Alert.alert('Error', 'Unable to capture photo. Please try again.');
    }
  };

  const handleRemovePhoto = async () => {
    setIsPickerVisible(false);
    const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || 'EH'
    )}&background=F6F6F8&color=FF5500&bold=true`;
    await updateAvatar(fallbackAvatar);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header using product-card light grey (#F6F6F8) */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        {/* Navigation Bar */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={() => router.replace('/(tabs)')}
            activeOpacity={0.8}
            accessibilityLabel="Go to Home">
            <Feather name="chevron-left" size={22} color="#1A1A1A" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Account</Text>

          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={() => router.push('/settings/help-support')}
            activeOpacity={0.8}
            accessibilityLabel="Notifications">
            <Ionicons name="notifications-outline" size={20} color="#1A1A1A" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        {/* User Profile Info (Real credentials from backend storage) */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            style={styles.avatarWrapper}
            onPress={handleAvatarPress}
            activeOpacity={0.85}
            accessibilityLabel="Change profile photo">
            {hasCustomPhoto ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarCircleLarge}>
                <Text style={styles.initialsTextLarge}>{getInitials(user?.name)}</Text>
              </View>
            )}

            {/* Camera badge in Avex Orange */}
            <View style={styles.cameraBadge}>
              {isUploading ? (
                <ActivityIndicator size={12} color={BrandColors.white} />
              ) : (
                <Feather name="camera" size={13} color={BrandColors.white} />
              )}
            </View>
          </TouchableOpacity>

          {isLoggedIn ? (
            <>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <View style={styles.memberTag}>
                <Ionicons name="sparkles" size={12} color={BrandColors.primary} />
                <Text style={styles.memberTagText}>Gold Member</Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.userName}>Welcome to Avex</Text>
              <Text style={styles.userEmail}>Sign in to view your real account & orders</Text>
              <TouchableOpacity
                style={styles.signInButton}
                onPress={() => router.push('/(auth)/login')}
                activeOpacity={0.88}>
                <Text style={styles.signInButtonText}>Sign In / Register →</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </SafeAreaView>

      {/* White Sheet with Rounded Top Corners */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Group 1: My Orders, Wallet & Coupons */}
          <View style={styles.cardGroup}>
            <AccountRow
              icon={<Feather name="package" size={18} color={BrandColors.primary} />}
              label="My Orders"
              badge={`${orders.length} ${orders.length === 1 ? 'Order' : 'Orders'}`}
              badgeColor={BrandColors.primary}
              iconBgColor="#FFF2EB"
              onPress={() => router.push('/orders/index')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Ionicons name="wallet-outline" size={19} color="#1A1A1A" />}
              label="Avex Wallet"
              badge="TSh 45,000"
              badgeColor="#10B981"
              onPress={() => router.push('/wallet')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="tag" size={18} color="#1A1A1A" />}
              label="Coupons & Vouchers"
              badge="3 Available"
              badgeColor={BrandColors.primary}
              onPress={() => router.push('/coupons')}
            />
          </View>

          {/* Group 2: Profile & Activities */}
          <View style={styles.cardGroup}>
            <AccountRow
              icon={<Feather name="camera" size={18} color={BrandColors.primary} />}
              label="Change Profile Photo"
              labelColor={BrandColors.primary}
              iconBgColor="#FFF2EB"
              onPress={handleAvatarPress}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="edit-3" size={18} color="#1A1A1A" />}
              label="Edit Profile"
              onPress={() => router.push('/settings/account-management')}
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
              onPress={() => router.push('/coupons')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="grid" size={18} color="#1A1A1A" />}
              label="Activities & Promos"
              onPress={() => router.push('/coupons')}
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
              icon={<Feather name="shield" size={18} color="#FFB800" />}
              label="VIP Membership"
              badge={isLoggedIn ? 'Gold VIP' : 'Guest'}
              badgeColor="#FFB800"
              iconBgColor="rgba(255, 184, 0, 0.12)"
              onPress={() => router.push('/membership')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="heart" size={18} color="#1A1A1A" />}
              label="My Wishlist"
              badge={`${wishlist.length} ${wishlist.length === 1 ? 'item' : 'items'}`}
              badgeColor={BrandColors.primary}
              onPress={() => router.push('/wishlist')}
            />
            <View style={styles.divider} />
            <AccountRow
              icon={<Feather name="download" size={18} color="#1A1A1A" />}
              label="Downloads"
              onPress={() => {}}
            />
          </View>

          {/* Group 4: Logout or Sign In */}
          <View style={styles.cardGroup}>
            {isLoggedIn ? (
              <AccountRow
                icon={<Feather name="log-out" size={18} color="#EF4444" />}
                label="Logout"
                labelColor="#EF4444"
                iconBgColor="#FEE2E2"
                onPress={handleLogout}
              />
            ) : (
              <AccountRow
                icon={<Feather name="log-in" size={18} color={BrandColors.primary} />}
                label="Sign In"
                labelColor={BrandColors.primary}
                iconBgColor="#FFF2EB"
                onPress={() => router.push('/(auth)/login')}
              />
            )}
          </View>
        </ScrollView>
      </View>

      {/* Profile Photo Picker Modal */}
      <Modal
        visible={isPickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsPickerVisible(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsPickerVisible(false)}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Profile Photo</Text>
            <Text style={styles.modalSubtitle}>
              Personalize your account across the Avex app
            </Text>

            <View style={styles.modalOptions}>
              <TouchableOpacity
                style={styles.modalOptionBtn}
                onPress={handleChooseFromGallery}
                activeOpacity={0.75}>
                <View style={styles.modalIconWrap}>
                  <Feather name="image" size={19} color={BrandColors.primary} />
                </View>
                <View style={styles.modalOptionTextWrap}>
                  <Text style={styles.modalOptionTitle}>Choose from Gallery</Text>
                  <Text style={styles.modalOptionSub}>Select an image from your library</Text>
                </View>
                <Feather name="chevron-right" size={18} color="#9CA3AF" />
              </TouchableOpacity>

              <View style={styles.modalDivider} />

              <TouchableOpacity
                style={styles.modalOptionBtn}
                onPress={handleTakePhoto}
                activeOpacity={0.75}>
                <View style={styles.modalIconWrap}>
                  <Feather name="camera" size={19} color={BrandColors.primary} />
                </View>
                <View style={styles.modalOptionTextWrap}>
                  <Text style={styles.modalOptionTitle}>Take Photo</Text>
                  <Text style={styles.modalOptionSub}>Use your camera for a new photo</Text>
                </View>
                <Feather name="chevron-right" size={18} color="#9CA3AF" />
              </TouchableOpacity>

              {hasCustomPhoto && (
                <>
                  <View style={styles.modalDivider} />
                  <TouchableOpacity
                    style={styles.modalOptionBtn}
                    onPress={handleRemovePhoto}
                    activeOpacity={0.75}>
                    <View style={[styles.modalIconWrap, { backgroundColor: '#FEE2E2' }]}>
                      <Feather name="trash-2" size={19} color="#EF4444" />
                    </View>
                    <View style={styles.modalOptionTextWrap}>
                      <Text style={[styles.modalOptionTitle, { color: '#EF4444' }]}>
                        Remove Photo
                      </Text>
                      <Text style={styles.modalOptionSub}>Revert to initials avatar</Text>
                    </View>
                    <Feather name="chevron-right" size={18} color="#9CA3AF" />
                  </TouchableOpacity>
                </>
              )}
            </View>

            <TouchableOpacity
              style={styles.modalCancelBtn}
              onPress={() => setIsPickerVisible(false)}
              activeOpacity={0.85}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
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
    backgroundColor: BrandColors.cardGray,
  },
  headerSafeArea: {
    backgroundColor: BrandColors.cardGray,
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
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECECEC',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...Shadows.soft,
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
  avatarSection: {
    alignItems: 'center',
    marginTop: Spacing.medium,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: Spacing.small,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    backgroundColor: '#ECECEC',
  },
  avatarCircleLarge: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    backgroundColor: BrandColors.cardGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsTextLarge: {
    fontSize: 28,
    fontWeight: '800',
    color: BrandColors.primary,
    letterSpacing: 0.8,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: BrandColors.primary,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.soft,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: -0.3,
  },
  userEmail: {
    fontSize: 13,
    color: '#767676',
    marginTop: 3,
    fontWeight: '500',
  },
  memberTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    marginTop: 6,
  },
  memberTagText: {
    fontSize: 11,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  signInButton: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 8,
  },
  signInButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.white,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.regular,
    paddingTop: 12,
    paddingBottom: Platform.select({ ios: 36, android: 24 }),
  },
  modalHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E0E4',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#767676',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  modalOptions: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  modalOptionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: Spacing.regular,
  },
  modalIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  modalOptionTextWrap: {
    flex: 1,
  },
  modalOptionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  modalOptionSub: {
    fontSize: 12,
    color: '#767676',
    marginTop: 2,
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
  modalCancelBtn: {
    backgroundColor: BrandColors.cardGray,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
});