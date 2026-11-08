import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';

interface HomeHeaderProps {
  cartCount?: number;
  onNotificationPress?: () => void;
  onCartPress?: () => void;
  onProfilePress?: () => void;
}

function getInitials(name?: string): string {
  if (!name) return 'EH';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function HomeHeader({
  cartCount = 0,
  onNotificationPress,
  onCartPress,
  onProfilePress,
}: HomeHeaderProps) {
  const { user } = useShop();

  const isLoggedIn = !!user && !!user.isLoggedIn;
  const firstName = user?.name ? user.name.split(' ')[0] : 'Guest';
  const mainGreeting = getTimeGreeting();

  const hasCustomPhoto =
    !!user?.avatar &&
    !user.avatar.includes('ui-avatars.com') &&
    !user.avatar.includes('photo-1534528741775');

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.profileSection}
        onPress={onProfilePress}
        activeOpacity={0.8}>
        {hasCustomPhoto ? (
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarCircle}>
            <Text style={styles.initialsText}>{getInitials(user?.name)}</Text>
          </View>
        )}

        <View style={styles.greetingContainer}>
          <Text style={styles.subGreeting}>
            {isLoggedIn ? `Hello ${firstName}` : 'Welcome to Avex'}
          </Text>
          <Text style={styles.mainGreeting}>{mainGreeting}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onNotificationPress}
          activeOpacity={0.75}
          accessibilityLabel="Notifications">
          <Feather name="bell" size={19} color={BrandColors.heading} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onCartPress}
          activeOpacity={0.75}
          accessibilityLabel="Shopping Cart">
          <Feather name="shopping-bag" size={19} color={BrandColors.heading} />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.small,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: BrandColors.border,
    backgroundColor: '#ECECEC',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: BrandColors.cardGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.primary,
    letterSpacing: 0.5,
  },
  greetingContainer: {
    justifyContent: 'center',
  },
  subGreeting: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  mainGreeting: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
    letterSpacing: -0.2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: BrandColors.primary,
    borderWidth: 1.5,
    borderColor: BrandColors.lightGray,
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: BrandColors.white,
    fontSize: 10,
    fontWeight: '800',
  },
});