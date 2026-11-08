import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function ScanQrScreen() {
  const router = useRouter();
  const { user } = useShop();
  const goBack = useSafeBack('/settings');

  const [mode, setMode] = useState<'scan' | 'myCode'>('scan');
  const [flashlightOn, setFlashlightOn] = useState(false);

  const handlePickFromGallery = () => {
    Alert.alert('Gallery', 'Select a QR code image from your device photos.');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Dark Header */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={goBack}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color={BrandColors.white} />
          </TouchableOpacity>

          {/* Mode Switcher Tabs */}
          <View style={styles.tabSwitchContainer}>
            <TouchableOpacity
              style={[styles.tabBtn, mode === 'scan' && styles.tabBtnActive]}
              onPress={() => setMode('scan')}
              activeOpacity={0.8}>
              <Text
                style={[styles.tabText, mode === 'scan' && styles.tabTextActive]}>
                Scan
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabBtn, mode === 'myCode' && styles.tabBtnActive]}
              onPress={() => setMode('myCode')}
              activeOpacity={0.8}>
              <Text
                style={[styles.tabText, mode === 'myCode' && styles.tabTextActive]}>
                My Code
              </Text>
            </TouchableOpacity>
          </View>

          {/* Flashlight toggle */}
          <TouchableOpacity
            style={[
              styles.headerCircleBtn,
              flashlightOn && { backgroundColor: BrandColors.primary },
            ]}
            onPress={() => setFlashlightOn(!flashlightOn)}
            activeOpacity={0.8}>
            <Ionicons
              name={flashlightOn ? 'flash' : 'flash-outline'}
              size={18}
              color={BrandColors.white}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Main Viewfinder or My QR code */}
      <View style={styles.content}>
        {mode === 'scan' ? (
          <View style={styles.scannerWrapper}>
            <Text style={styles.instructionText}>
              Align QR code within the frame to scan
            </Text>

            {/* Viewfinder Reticle */}
            <View style={styles.reticle}>
              <View style={[styles.corner, styles.cornerTL]} />
              <View style={[styles.corner, styles.cornerTR]} />
              <View style={[styles.corner, styles.cornerBL]} />
              <View style={[styles.corner, styles.cornerBR]} />

              {/* Animated laser line simulation */}
              <View style={styles.laserLine} />
            </View>

            {/* Bottom Actions */}
            <View style={styles.bottomActions}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={handlePickFromGallery}
                activeOpacity={0.8}>
                <View style={styles.actionIconCircle}>
                  <Feather name="image" size={20} color={BrandColors.white} />
                </View>
                <Text style={styles.actionLabel}>Upload Photo</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.myCodeWrapper}>
            <View style={styles.qrCard}>
              <View style={styles.avatarWrap}>
                <Ionicons name="person" size={28} color={BrandColors.white} />
              </View>
              <Text style={styles.qrName}>{user?.name || 'Avex Member'}</Text>
              <Text style={styles.qrUsername}>
                @{user?.name ? user.name.toLowerCase().replace(/\s+/g, '_') : 'avex_user'}
              </Text>

              {/* Simulated QR Grid */}
              <View style={styles.qrGrid}>
                <Ionicons name="qr-code" size={180} color="#1A1A1A" />
              </View>

              <Text style={styles.qrScanHint}>
                Scan this code with another Avex user to share your profile & wishlist
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
  },
  headerSafeArea: {
    backgroundColor: '#121214',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
  },
  headerCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F1F24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabSwitchContainer: {
    flexDirection: 'row',
    backgroundColor: '#1F1F24',
    borderRadius: 20,
    padding: 3,
  },
  tabBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 17,
  },
  tabBtnActive: {
    backgroundColor: BrandColors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9CA3AF',
  },
  tabTextActive: {
    color: BrandColors.white,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.regular,
  },
  scannerWrapper: {
    alignItems: 'center',
    width: '100%',
  },
  instructionText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 36,
    textAlign: 'center',
    fontWeight: '600',
  },
  reticle: {
    width: 250,
    height: 250,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: BrandColors.primary,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 10,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 10,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 10,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 10,
  },
  laserLine: {
    width: '90%',
    height: 2,
    backgroundColor: BrandColors.primary,
    opacity: 0.85,
  },
  bottomActions: {
    marginTop: 48,
    alignItems: 'center',
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
  },
  actionIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1F1F24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.white,
  },
  myCodeWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  qrCard: {
    width: '88%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: Spacing.large,
    alignItems: 'center',
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  qrName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  qrUsername: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    marginTop: 2,
  },
  qrGrid: {
    padding: 16,
    marginVertical: 16,
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
  },
  qrScanHint: {
    fontSize: 12,
    color: '#767676',
    textAlign: 'center',
    lineHeight: 16,
  },
});