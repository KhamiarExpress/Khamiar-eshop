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
  const [isFocused, setIsFocused] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(auth)/login');
    }
  };

  const handleContinue = () => {
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      handleBack();
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Decorative Organic Fluid Waves in soft peach/orange accent on clean white */}
      <View style={styles.topRightWaveOuter} />
      <View style={styles.topRightWaveInner} />

      <SafeAreaView edges={['top']} style={styles.safeContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}>
          {/* Header Row: Back button + Brand Logo */}
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBack}
              activeOpacity={0.8}
              accessibilityLabel="Go back">
              <Feather name="chevron-left" size={24} color={BrandColors.heading} />
            </TouchableOpacity>

            <View style={styles.brandBadge}>
              <View style={styles.brandIconCircle}>
                <Ionicons name="bag-handle" size={16} color={BrandColors.white} />
              </View>
              <Text style={styles.brandText}>Avex</Text>
            </View>

            <View style={{ width: 42 }} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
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
                <View
                  style={[
                    styles.radioOuter,
                    resetMethod === 'email' && styles.radioOuterActive,
                  ]}>
                  {resetMethod === 'email' && <View style={styles.radioInner} />}
                </View>
                <Text
                  style={[
                    styles.radioLabel,
                    resetMethod === 'email' && styles.radioLabelActive,
                  ]}>
                  Email
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setResetMethod('phone')}
                activeOpacity={0.8}>
                <View
                  style={[
                    styles.radioOuter,
                    resetMethod === 'phone' && styles.radioOuterActive,
                  ]}>
                  {resetMethod === 'phone' && <View style={styles.radioInner} />}
                </View>
                <Text
                  style={[
                    styles.radioLabel,
                    resetMethod === 'phone' && styles.radioLabelActive,
                  ]}>
                  Phone
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input Field: Product Card Light Grey (#F6F6F8) */}
            <View
              style={[
                styles.inputWrapper,
                isFocused && styles.inputWrapperFocused,
              ]}>
              <TextInput
                value={contactValue}
                onChangeText={setContactValue}
                placeholder={resetMethod === 'phone' ? 'Phone Number' : 'Email Address'}
                placeholderTextColor="#9CA3AF"
                keyboardType={resetMethod === 'phone' ? 'phone-pad' : 'email-address'}
                autoCapitalize="none"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                style={styles.textInput}
              />
              <Feather
                name={resetMethod === 'phone' ? 'phone' : 'mail'}
                size={19}
                color={isFocused ? BrandColors.primary : '#9CA3AF'}
                style={styles.inputRightIcon}
              />
            </View>

            {/* Primary Action Button: Solid Orange with White Text */}
            <TouchableOpacity
              style={styles.orangeButton}
              onPress={handleContinue}
              activeOpacity={0.9}>
              <Text style={styles.orangeButtonText}>
                {isSent ? 'OTP Sent!' : 'Continue →'}
              </Text>
            </TouchableOpacity>

            {/* Return to Login */}
            <TouchableOpacity
              style={styles.backToLoginRow}
              onPress={handleBack}
              activeOpacity={0.8}>
              <Feather name="arrow-left" size={16} color={BrandColors.primary} />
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
    backgroundColor: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
  },
  safeContainer: {
    flex: 1,
    zIndex: 10,
  },
  topRightWaveOuter: {
    position: 'absolute',
    top: -60,
    right: -50,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#FFF2EB',
    zIndex: 1,
  },
  topRightWaveInner: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 180,
    height: 200,
    borderRadius: 90,
    backgroundColor: '#FFE3D4',
    opacity: 0.85,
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
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BrandColors.cardGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  brandIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandText: {
    fontSize: 22,
    fontWeight: '900',
    color: BrandColors.heading,
    letterSpacing: -0.3,
  },
  scrollContent: {
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.large,
    paddingBottom: Platform.select({ ios: 40, android: 80 }),
    flexGrow: 1,
  },
  headlineContainer: {
    marginBottom: Spacing.extraLarge,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: BrandColors.heading,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: BrandColors.secondaryText,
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
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioOuterActive: {
    borderColor: BrandColors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BrandColors.primary,
  },
  radioLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
  radioLabelActive: {
    color: BrandColors.heading,
    fontWeight: '700',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    borderRadius: 22,
    height: 54,
    paddingHorizontal: Spacing.regular,
    borderWidth: 1.5,
    borderColor: '#ECECEC',
    marginBottom: Spacing.large,
  },
  inputWrapperFocused: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFFFFF',
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: BrandColors.heading,
    fontWeight: '600',
  },
  inputRightIcon: {
    paddingLeft: Spacing.small,
  },
  orangeButton: {
    backgroundColor: BrandColors.primary,
    height: 54,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  orangeButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: 0.3,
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
    color: BrandColors.primary,
  },
});
