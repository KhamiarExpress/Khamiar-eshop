import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { USER_PROFILE } from '@/data/mockData';

interface HomeHeaderProps {
  cartCount?: number;
  onNotificationPress?: () => void;
  onCartPress?: () => void;
  onProfilePress?: () => void;
}

export function HomeHeader({
  cartCount = 0,
  onNotificationPress,
  onCartPress,
  onProfilePress,
}: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.profileSection}
        onPress={onProfilePress}
        activeOpacity={0.8}>
        <Image source={{ uri: USER_PROFILE.avatar }} style={styles.avatar} />
        <View style={styles.greetingContainer}>
          <Text style={styles.subGreeting}>Hello {USER_PROFILE.name}</Text>
          <Text style={styles.mainGreeting}>{USER_PROFILE.greeting}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onNotificationPress}
          activeOpacity={0.75}
          accessibilityLabel="Notifications">
          <Feather name="bell" size={19} color={BrandColors.heading} />
          {USER_PROFILE.unreadNotifications > 0 && <View style={styles.notificationDot} />}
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
