import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { BrandColors } from '@/constants/theme';

interface SuccessBadgeProps {
  size?: number;
  badgeColor?: string;
  checkColor?: string;
}

export function SuccessBadge({
  size = 140,
  badgeColor = '#FFFFFF',
  checkColor = BrandColors.primary,
}: SuccessBadgeProps) {
  // Mathematically balanced, 8-lobed symmetrical scalloped rosette path in 100x100 viewBox
  // Peak outer radius Rout = 45, Valley inner radius Rin = 37, centered at (50, 50)
  const rosettePath =
    'M 50.00 5.00 ' +
    'C 56.14 5.00, 57.26 12.96, 64.16 15.82 ' +
    'C 71.05 18.67, 77.48 13.84, 81.82 18.18 ' +
    'C 86.16 22.52, 81.33 28.95, 84.18 35.84 ' +
    'C 87.04 42.74, 95.00 43.86, 95.00 50.00 ' +
    'C 95.00 56.14, 87.04 57.26, 84.18 64.16 ' +
    'C 81.33 71.05, 86.16 77.48, 81.82 81.82 ' +
    'C 77.48 86.16, 71.05 81.33, 64.16 84.18 ' +
    'C 57.26 87.04, 56.14 95.00, 50.00 95.00 ' +
    'C 43.86 95.00, 42.74 87.04, 35.84 84.18 ' +
    'C 28.95 81.33, 22.52 86.16, 18.18 81.82 ' +
    'C 13.84 77.48, 18.67 71.05, 15.82 64.16 ' +
    'C 12.96 57.26, 5.00 56.14, 5.00 50.00 ' +
    'C 5.00 43.86, 12.96 42.74, 15.82 35.84 ' +
    'C 18.67 28.95, 13.84 22.52, 18.18 18.18 ' +
    'C 22.52 13.84, 28.95 18.67, 35.84 15.82 ' +
    'C 42.74 12.96, 43.86 5.00, 50.00 5.00 Z';

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* 8-lobed symmetrical scalloped rosette badge */}
      <Path
        d={rosettePath}
        fill={badgeColor}
      />

      {/* Bold, optically and geometrically centered checkmark */}
      <Path
        d="M 33 48.5 L 44 59.5 L 67 36.5"
        fill="none"
        stroke={checkColor}
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
