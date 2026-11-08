import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, G, Defs, RadialGradient, Stop } from 'react-native-svg';

interface GlowingTickBadgeProps {
  size?: number;
}

export function GlowingTickBadge({ size = 150 }: GlowingTickBadgeProps) {
  return (
    <View style={[styles.container, { width: size * 1.8, height: size * 1.8 }]}>
      {/* Radiant Glowing Background Aura */}
      <View style={[styles.outerGlow, { width: size * 1.7, height: size * 1.7, borderRadius: (size * 1.7) / 2 }]} />
      <View style={[styles.middleGlow, { width: size * 1.35, height: size * 1.35, borderRadius: (size * 1.35) / 2 }]} />
      <View style={[styles.innerGlow, { width: size * 1.05, height: size * 1.05, borderRadius: (size * 1.05) / 2 }]} />

      {/* The Scalloped Rosette Verified Badge in Brand Orange with White Checkmark */}
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="badgeGrad" cx="50%" cy="40%" r="60%">
            <Stop offset="0%" stopColor="#FF7022" />
            <Stop offset="100%" stopColor="#FF4A00" />
          </RadialGradient>
        </Defs>

        <G>
          {/* 16-point scalloped starburst rosette */}
          <Path
            fill="url(#badgeGrad)"
            d="M50 0 
               C53 5 58 6 62 8 
               C66 10 71 10 75 13 
               C79 16 82 20 84 24 
               C86 28 89 33 90 37 
               C91 41 94 45 94 50 
               C94 55 91 59 90 63 
               C89 67 86 72 84 76 
               C82 80 79 84 75 87 
               C71 90 66 90 62 92 
               C58 94 53 95 50 100 
               C47 95 42 94 38 92 
               C34 90 29 90 25 87 
               C21 84 18 80 16 76 
               C14 72 11 67 10 63 
               C9 59 6 55 6 50 
               C6 45 9 41 10 37 
               C11 33 14 28 16 24 
               C18 20 21 16 25 13 
               C29 10 34 10 38 8 
               C42 6 47 5 50 0 Z"
          />

          {/* Crisp White Centered Checkmark */}
          <Path
            d="M33 50 L44 61 L67 37"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  outerGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 85, 0, 0.12)',
  },
  middleGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 85, 0, 0.22)',
  },
  innerGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 85, 0, 0.35)',
  },
});
