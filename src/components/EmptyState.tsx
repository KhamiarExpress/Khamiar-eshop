import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';

export interface EmptyStateProps {
  icon?: keyof typeof Feather.glyphMap;
  title: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
  secondaryActionText?: string;
  onSecondaryAction?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

export function EmptyState({
  icon = 'package',
  title,
  subtitle,
  actionText,
  onAction,
  secondaryActionText,
  onSecondaryAction,
  containerStyle,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.iconCircle}>
        <Feather name={icon} size={32} color={BrandColors.primary} />
      </View>

      <Text style={styles.title}>{title}</Text>

      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

      {(actionText || secondaryActionText) && (
        <View style={styles.actionsContainer}>
          {actionText && onAction && (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={onAction}
              activeOpacity={0.85}>
              <Text style={styles.primaryBtnText}>{actionText}</Text>
            </TouchableOpacity>
          )}

          {secondaryActionText && onSecondaryAction && (
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={onSecondaryAction}
              activeOpacity={0.75}>
              <Text style={styles.secondaryBtnText}>{secondaryActionText}</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.extraLarge,
    paddingVertical: Spacing.huge,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: BrandColors.cardGray,
    borderWidth: 1,
    borderColor: '#EAEAEF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.regular,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
    textAlign: 'center',
    marginBottom: Spacing.small,
  },
  subtitle: {
    fontSize: 13.5,
    color: BrandColors.secondaryText,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 320,
    marginBottom: Spacing.large,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  primaryBtn: {
    height: 42,
    paddingHorizontal: 22,
    backgroundColor: BrandColors.primary,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.primaryBtn,
  },
  primaryBtnText: {
    color: BrandColors.white,
    fontSize: 13.5,
    fontWeight: '700',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  secondaryBtn: {
    height: 42,
    paddingHorizontal: 18,
    backgroundColor: BrandColors.cardGray,
    borderWidth: 1,
    borderColor: '#EAEAEF',
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: BrandColors.heading,
    fontSize: 13,
    fontWeight: '600',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
