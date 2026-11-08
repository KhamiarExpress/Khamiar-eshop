import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [resetMethod, setResetMethod] = useState<'email' | 'phone'>('phone');
  const [contactValue, setContactValue] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleContinue = () => {
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      router.back();
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Decorative Organic Fluid Blobs from the design */}
      <View style={styles.topRightBlob} />
      <View style={styles.topRightInnerBlob} />

      <SafeAreaView edges={['top', 'bottom']} style={styles.safeContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}>
          {/* Header Row: Back button + Brand Logo */}
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.8}
              accessibilityLabel="Go back">
              <Feather name="chevron-left" size={24} color={BrandColors.white} />
            </TouchableOpacity>

            <View style={styles.brandBadge}>
              <View style={styles.brandIconCircle}>
                <Ionicons name="bag-handle" size={16} color={BrandColors.primary} />
              </View>
              <Text style={styles.brandText}>Avex</Text>
            </View>

            <View style={{ width: 40 }} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {/* Title & Subtitle */}
            <View style={styles.headlineContainer}>
              <Text style={styles.title}>Reset Password</Text>
              <Text style={styles.subtitle}>
                Enter Your Email/Phone Number Below To Receive Your OTP Number
              </Text>
            </View>

            {/* Radio Selectors: Email vs Phone */}
            <View style={styles.radioRow}>
              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setResetMethod('email')}
                activeOpacity={0.8}>
                <View style={styles.radioOuter}>
                  {resetMethod === 'email' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Email</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setResetMethod('phone')}
                activeOpacity={0.8}>
                <View style={styles.radioOuter}>
                  {resetMethod === 'phone' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Phone</Text>
              </TouchableOpacity>
            </View>

            {/* Input Field: Translucent Glass Pill */}
            <View style={styles.inputWrapper}>
              <TextInput
                value={contactValue}
                onChangeText={setContactValue}
                placeholder={resetMethod === 'phone' ? 'Phone Number' : 'Email Address'}
                placeholderTextColor="rgba(255, 255, 255, 0.72)"
                keyboardType={resetMethod === 'phone' ? 'phone-pad' : 'email-address'}
                autoCapitalize="none"
                style={styles.textInput}
              />
              <Feather
                name={resetMethod === 'phone' ? 'phone' : 'mail'}
                size={18}
                color="rgba(255, 255, 255, 0.85)"
                style={styles.inputRightIcon}
              />
            </View>

            {/* Primary Action Button: Solid White Pill */}
            <TouchableOpacity
              style={styles.whiteButton}
              onPress={handleContinue}
              activeOpacity={0.9}>
              <Text style={styles.whiteButtonText}>
                {isSent ? 'OTP Sent!' : 'Continue →'}
              </Text>
            </TouchableOpacity>

            {/* Return to Login */}
            <TouchableOpacity
              style={styles.backToLoginRow}
              onPress={() => router.back()}
              activeOpacity={0.8}>
              <Feather name="arrow-left" size={15} color="rgba(255, 255, 255, 0.9)" />
              <Text style={styles.backToLoginText}>Back to Sign In</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF5400',
    position: 'relative',
    overflow: 'hidden',
  },
  safeContainer: {
    flex: 1,
    zIndex: 10,
  },
  topRightBlob: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#FF7A33',
    opacity: 0.85,
    zIndex: 1,
  },
  topRightInnerBlob: {
    position: 'absolute',
    top: -20,
    right: -10,
    width: 170,
    height: 190,
    borderRadius: 85,
    backgroundColor: '#FFA166',
    opacity: 0.6,
    zIndex: 2,
    transform: [{ rotate: '25deg' }],
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  brandIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: BrandColors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandText: {
    fontSize: 20,
    fontWeight: '900',
    color: BrandColors.white,
    letterSpacing: -0.3,
  },
  scrollContent: {
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.massive,
    paddingBottom: Spacing.extraLarge,
    flexGrow: 1,
  },
  headlineContainer: {
    marginBottom: Spacing.extraLarge,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.88)',
    lineHeight: 21,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.huge,
    marginBottom: Spacing.large,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: BrandColors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BrandColors.white,
  },
  radioLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.white,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: 22,
    height: 54,
    paddingHorizontal: Spacing.regular,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    marginBottom: Spacing.large,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: BrandColors.white,
    fontWeight: '500',
  },
  inputRightIcon: {
    paddingLeft: Spacing.small,
  },
  whiteButton: {
    backgroundColor: BrandColors.white,
    height: 52,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.card,
  },
  whiteButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FF5400',
    letterSpacing: 0.2,
  },
  backToLoginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.huge,
  },
  backToLoginText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.95)',
  },
});
