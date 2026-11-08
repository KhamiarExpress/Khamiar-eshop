import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BrandColors, Spacing, Shadows } from '@/constants/theme';

export interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation?: any;
  navigateToTab?: (routeKey: string) => void;
}

export function CustomTabBar({ state, descriptors, navigation, navigateToTab }: CustomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            if (navigation?.emit) {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            } else if (navigateToTab) {
              navigateToTab(route.key);
            }
          };

          let iconName: any = 'home';
          let label = 'Home';

          if (route.name === 'index') {
            label = 'Home';
            iconName = 'home';
          } else if (route.name === 'search') {
            label = 'Search';
            iconName = 'search';
          } else if (route.name === 'shop') {
            label = 'Shop';
            iconName = 'shopping-bag';
          } else if (route.name === 'profile') {
            label = 'Profile';
            iconName = 'user';
          }

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={(options as any).tabBarTestID}
              onPress={onPress}
              style={styles.tabButton}
              activeOpacity={0.8}>
              <View style={styles.iconContainer}>
                {route.name === 'shop' ? (
                  <Ionicons
                    name={isFocused ? 'storefront' : 'storefront-outline'}
                    size={22}
                    color={isFocused ? BrandColors.primary : BrandColors.mutedText}
                  />
                ) : (
                  <Feather
                    name={iconName}
                    size={21}
                    color={isFocused ? BrandColors.primary : BrandColors.mutedText}
                  />
                )}
                {isFocused && <View style={styles.activeDot} />}
              </View>
              <Text
                style={[
                  styles.label,
                  { color: isFocused ? BrandColors.primary : BrandColors.mutedText },
                ]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: BrandColors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F2',
    ...Shadows.soft,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: Spacing.small,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 2,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 26,
    position: 'relative',
  },
  activeDot: {
    position: 'absolute',
    bottom: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: BrandColors.primary,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
  },
});
