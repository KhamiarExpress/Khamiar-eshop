import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { BrandColors } from '@/constants/theme';

interface SuccessBadgeProps {
  size?: number;
  badgeColor?: string;
  checkColor?: string;
}

export function SuccessBadge({
  size = 130,
  badgeColor = '#FFFFFF',
  checkColor = BrandColors.primary,
}: SuccessBadgeProps) {
  // 10-lobed smooth scalloped rosette path in 100x100 viewBox
  const rosettePath =
    'M50 4 ' +
    'C55 4 60 8 63 12 C66 16 71 18 75 21 C79 24 82 28 84 33 C86 38 89 42 89 47 ' +
    'C89 53 86 57 84 62 C82 67 79 71 75 74 C71 77 66 79 63 83 C60 87 55 91 50 91 ' +
    'C45 91 40 87 37 83 C34 79 29 77 25 74 C21 71 18 67 16 62 C14 57 11 53 11 47 ' +
    'C11 42 14 38 16 33 C18 28 21 24 25 21 C29 18 34 16 37 12 C40 8 45 4 50 4 Z';

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* 10-lobed scalloped rosette badge */}
      <Path
        d={rosettePath}
        fill={badgeColor}
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
      />

      {/* Bold checkmark in center */}
      <Path
        d="M33 48 L44 59 L67 36"
        fill="none"
        stroke={checkColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
