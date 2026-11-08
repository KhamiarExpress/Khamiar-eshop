import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

interface ParticleData {
  id: number;
  type: 'strip' | 'dot' | 'ribbon';
  color: string;
  angle: number;
  distance: number;
  initialRotation: number;
  size: number;
  delay: number;
}

const PARTICLES: ParticleData[] = [
  // Top sector
  { id: 1, type: 'ribbon', color: '#FBBF24', angle: -75, distance: 130, initialRotation: 15, size: 24, delay: 50 },
  { id: 2, type: 'dot', color: '#38BDF8', angle: -50, distance: 155, initialRotation: 0, size: 7, delay: 100 },
  { id: 3, type: 'strip', color: '#34D399', angle: -30, distance: 125, initialRotation: 45, size: 14, delay: 150 },
  { id: 4, type: 'ribbon', color: '#F472B6', angle: -10, distance: 160, initialRotation: -30, size: 22, delay: 80 },

  // Right sector
  { id: 5, type: 'strip', color: '#FBBF24', angle: 15, distance: 135, initialRotation: 75, size: 16, delay: 120 },
  { id: 6, type: 'ribbon', color: '#EF4444', angle: 35, distance: 140, initialRotation: -45, size: 26, delay: 60 },
  { id: 7, type: 'dot', color: '#34D399', angle: 55, distance: 120, initialRotation: 0, size: 6, delay: 160 },
  { id: 8, type: 'strip', color: '#38BDF8', angle: 75, distance: 150, initialRotation: 20, size: 14, delay: 90 },

  // Bottom sector
  { id: 9, type: 'ribbon', color: '#FBBF24', angle: 105, distance: 130, initialRotation: 60, size: 22, delay: 140 },
  { id: 10, type: 'dot', color: '#FFFFFF', angle: 125, distance: 145, initialRotation: 0, size: 7, delay: 70 },
  { id: 11, type: 'ribbon', color: '#EF4444', angle: 145, distance: 140, initialRotation: -20, size: 24, delay: 110 },
  { id: 12, type: 'strip', color: '#38BDF8', angle: 170, distance: 135, initialRotation: 40, size: 15, delay: 130 },

  // Left sector
  { id: 13, type: 'strip', color: '#34D399', angle: -165, distance: 130, initialRotation: -60, size: 14, delay: 80 },
  { id: 14, type: 'ribbon', color: '#FBBF24', angle: -140, distance: 155, initialRotation: 35, size: 28, delay: 150 },
  { id: 15, type: 'dot', color: '#FFFFFF', angle: -115, distance: 125, initialRotation: 0, size: 6, delay: 90 },
  { id: 16, type: 'strip', color: '#F472B6', angle: -95, distance: 145, initialRotation: -15, size: 16, delay: 110 },

  // Outer accents
  { id: 17, type: 'dot', color: '#38BDF8', angle: -65, distance: 180, initialRotation: 0, size: 5, delay: 160 },
  { id: 18, type: 'strip', color: '#FBBF24', angle: 25, distance: 175, initialRotation: 55, size: 13, delay: 130 },
  { id: 19, type: 'ribbon', color: '#34D399', angle: 90, distance: 165, initialRotation: -40, size: 20, delay: 170 },
  { id: 20, type: 'dot', color: '#EF4444', angle: -150, distance: 170, initialRotation: 0, size: 6, delay: 120 },
];

function ConfettiPiece({ item }: { item: ParticleData }) {
  const rad = (item.angle * Math.PI) / 180;
  const targetX = Math.cos(rad) * item.distance;
  const targetY = Math.sin(rad) * item.distance;

  const progress = useSharedValue(0);
  const floatOffset = useSharedValue(0);
  const rotation = useSharedValue(item.initialRotation);

  useEffect(() => {
    // 1. Initial burst explosion from center
    progress.value = withDelay(
      item.delay,
      withTiming(1, { duration: 650, easing: Easing.out(Easing.back(1.4)) })
    );

    // 2. Subtle continuous floating motion
    floatOffset.value = withDelay(
      item.delay + 650,
      withRepeat(
        withSequence(
          withTiming(6, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
          withTiming(-6, { duration: 1800, easing: Easing.inOut(Easing.quad) })
        ),
        -1,
        true
      )
    );

    // 3. Gentle wobble rotation
    rotation.value = withDelay(
      item.delay + 650,
      withRepeat(
        withSequence(
          withTiming(item.initialRotation + 18, { duration: 2200, easing: Easing.inOut(Easing.quad) }),
          withTiming(item.initialRotation - 18, { duration: 2200, easing: Easing.inOut(Easing.quad) })
        ),
        -1,
        true
      )
    );
  }, [floatOffset, item.delay, item.initialRotation, progress, rotation]);

  const animatedStyle = useAnimatedStyle(() => {
    const currentX = targetX * progress.value;
    const currentY = targetY * progress.value + floatOffset.value;

    return {
      transform: [
        { translateX: currentX },
        { translateY: currentY },
        { rotate: `${rotation.value}deg` },
        { scale: progress.value },
      ],
      opacity: progress.value,
    };
  });

  return (
    <Animated.View style={[styles.particleContainer, animatedStyle]}>
      {item.type === 'dot' && (
        <View
          style={{
            width: item.size,
            height: item.size,
            borderRadius: item.size / 2,
            backgroundColor: item.color,
          }}
        />
      )}

      {item.type === 'strip' && (
        <View
          style={{
            width: 5,
            height: item.size,
            borderRadius: 2.5,
            backgroundColor: item.color,
          }}
        />
      )}

      {item.type === 'ribbon' && (
        <Svg width={item.size} height={item.size * 0.9} viewBox="0 0 20 20">
          <Path
            d="M2 16 C6 18, 8 10, 12 12 C15 14, 16 8, 18 4"
            fill="none"
            stroke={item.color}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </Svg>
      )}
    </Animated.View>
  );
}

export function AnimatedConfetti() {
  return (
    <View pointerEvents="none" style={styles.container}>
      {PARTICLES.map((particle) => (
        <ConfettiPiece key={particle.id} item={particle} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  particleContainer: {
    position: 'absolute',
  },
});
