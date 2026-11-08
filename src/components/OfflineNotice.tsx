import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Network from 'expo-network';
import { BrandColors, BorderRadius, Spacing } from '@/constants/theme';

export function OfflineNotice() {
  const networkState = Network.useNetworkState();
  const [slideAnim] = useState(() => new Animated.Value(-60));
  const [isChecking, setIsChecking] = useState(false);

  const isOffline =
    networkState.isConnected === false ||
    networkState.isInternetReachable === false;

  const handleRetry = async () => {
    setIsChecking(true);
    try {
      await Network.getNetworkStateAsync();
    } catch {
      // ignore
    } finally {
      setTimeout(() => {
        setIsChecking(false);
      }, 500);
    }
  };

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isOffline ? 0 : -60,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOffline, slideAnim]);

  if (!isOffline) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.banner,
        {
          transform: [{ translateY: slideAnim }],
        },
      ]}>
      <View style={styles.content}>
        <Feather name="wifi-off" size={16} color={BrandColors.white} />
        <Text style={styles.text} numberOfLines={1}>
          No Internet Connection • Browsing cached items
        </Text>
      </View>

      <TouchableOpacity
        style={styles.retryBtn}
        onPress={handleRetry}
        disabled={isChecking}
        activeOpacity={0.8}>
        <Text style={styles.retryText}>{isChecking ? 'Checking...' : 'Retry'}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    backgroundColor: '#1E1E22',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    marginRight: 8,
  },
  text: {
    color: BrandColors.white,
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  retryBtn: {
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
  },
  retryText: {
    color: BrandColors.white,
    fontSize: 11,
    fontWeight: '700',
  },
});
