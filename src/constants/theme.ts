import { Platform } from 'react-native';

export const BrandColors = {
  primary: '#FF5500',
  primaryDark: '#E04700',
  primaryLight: '#FFF2EB',
  primaryGlow: 'rgba(255, 85, 0, 0.15)',

  // Promo Banner Pink Gradient
  promoPinkStart: '#FF2A6D',
  promoPinkEnd: '#FF5A88',
  promoPinkLight: '#FFE8EF',

  // Neutrals
  dark: '#141416',
  heading: '#1A1A1A',
  body: '#2D2D2D',
  secondaryText: '#767676',
  mutedText: '#9E9E9E',
  lightGray: '#F5F5F7',
  cardGray: '#F6F6F8',
  surfaceGray: '#FAFAFB',
  border: '#E8E8E8',
  white: '#FFFFFF',

  // Status & Badges
  badgeDot: '#FF453A',
  success: '#10B981',
  star: '#FFB800',

  // Color Swatches from details screen
  swatches: {
    burgundy: '#5B1E29',
    amber: '#C8681A',
    royalBlue: '#2A52BE',
    olive: '#4B5320',
  },
} as const;

export const Colors = {
  light: {
    primary: BrandColors.primary,
    text: BrandColors.heading,
    textSecondary: BrandColors.secondaryText,
    muted: BrandColors.mutedText,
    background: '#FFFFFF',
    screenBackground: '#FFFFFF',
    backgroundElement: BrandColors.lightGray,
    backgroundSelected: BrandColors.primaryLight,
    card: BrandColors.cardGray,
    border: BrandColors.border,
    tint: BrandColors.primary,
  },
  dark: {
    primary: BrandColors.primary,
    text: '#FFFFFF',
    textSecondary: '#A0A0A5',
    muted: '#71717A',
    background: '#121214',
    screenBackground: '#121214',
    backgroundElement: '#1F2024',
    backgroundSelected: '#2E201B',
    card: '#1C1D21',
    border: '#2A2B30',
    tint: BrandColors.primary,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  tiny: 4,
  small: 8,
  medium: 12,
  regular: 16,
  large: 20,
  extraLarge: 24,
  huge: 32,
  massive: 48,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
  full: 9999,
} as const;

export const Shadows = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
  },
  floating: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  primaryBtn: {
    shadowColor: BrandColors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
};

export const MaxContentWidth = 600;
export const BottomTabInset = Platform.select({ ios: 60, android: 70 }) ?? 60;
