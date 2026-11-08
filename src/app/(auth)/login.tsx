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
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';
import { GoogleIcon } from '@/components/GoogleIcon';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useShop();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length > 0;
  const isFormValid = isEmailValid && isPasswordValid;

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleLogin = async () => {
    setHasAttemptedSubmit(true);
    if (!isFormValid) {
      return;
    }

    setIsLoading(true);
    try {
      await login(email.trim(), password);
      setIsLoading(false);
      router.replace('/(tabs)');
    } catch (err) {
      setIsLoading(false);
      console.error('Login error:', err);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Decorative Organic Fluid Wave Blobs in warm soft peach/orange & light gray */}
      <View style={styles.topRightWaveOuter} />
      <View style={styles.topRightWaveInner} />
      <View style={styles.bottomLeftWave} />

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

            <TouchableOpacity
              onPress={() => router.replace('/(tabs)')}
              activeOpacity={0.7}
              style={styles.guestBtn}>
              <Text style={styles.guestBtnText}>Skip</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            contentContainerStyle={styles.scrollContent}>
            {/* Welcoming Headline */}
            <View style={styles.headlineContainer}>
              <Text style={styles.title}>
                Hey,{'\n'}Let&apos;s Sign In!
              </Text>
              <Text style={styles.subtitle}>
                Sign in to your Avex account to continue shopping
              </Text>
            </View>

            {/* Form Fields: Soft Gray Product-Card-Style Pills */}
            <View style={styles.formContainer}>
              {/* Email Input */}
              <View style={styles.fieldBlock}>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'email' && styles.inputWrapperFocused,
                    ((hasAttemptedSubmit && !isEmailValid) ||
                      (email.length > 3 && !isEmailValid)) &&
                      styles.inputWrapperError,
                  ]}>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Email"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.textInput}
                  />
                  <Feather
                    name="mail"
                    size={19}
                    color={focusedField === 'email' ? BrandColors.primary : '#9CA3AF'}
                    style={styles.inputRightIcon}
                  />
                </View>
                {((hasAttemptedSubmit && !isEmailValid) ||
                  (email.length > 3 && !isEmailValid)) && (
                  <View style={styles.validationMessageRow}>
                    <Feather name="alert-circle" size={13} color="#EF4444" />
                    <Text style={styles.errorText}>Please enter a valid email address</Text>
                  </View>
                )}
              </View>

              {/* Password Input */}
              <View style={styles.fieldBlock}>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'password' && styles.inputWrapperFocused,
                    hasAttemptedSubmit && !isPasswordValid && styles.inputWrapperError,
                  ]}>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showPassword}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.textInput}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                    activeOpacity={0.7}
                    style={styles.inputRightIcon}>
                    <Feather
                      name={showPassword ? 'eye' : 'eye-off'}
                      size={19}
                      color={focusedField === 'password' ? BrandColors.primary : '#9CA3AF'}
                    />
                  </TouchableOpacity>
                </View>
                {hasAttemptedSubmit && !isPasswordValid && (
                  <View style={styles.validationMessageRow}>
                    <Feather name="alert-circle" size={13} color="#EF4444" />
                    <Text style={styles.errorText}>Please enter your password</Text>
                  </View>
                )}
              </View>

              {/* Forgot Password Right Link (Orange) */}
              <TouchableOpacity
                onPress={() => router.push('/(auth)/forgot-password')}
                activeOpacity={0.75}
                style={styles.forgotPasswordContainer}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* Primary Action Button: SOLID ORANGE with WHITE TEXT */}
              <TouchableOpacity
                style={[
                  styles.orangeButton,
                  (isLoading || (hasAttemptedSubmit && !isFormValid)) &&
                    styles.orangeButtonDisabled,
                ]}
                onPress={handleLogin}
                activeOpacity={0.9}
                disabled={isLoading}>
                {isLoading ? (
                  <ActivityIndicator color={BrandColors.white} />
                ) : (
                  <Text style={styles.orangeButtonText}>Login →</Text>
                )}
              </TouchableOpacity>

              {/* Divider: Or Login With */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Or Login With</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Google Button */}
              <TouchableOpacity
                style={styles.googleButton}
                onPress={handleLogin}
                activeOpacity={0.88}>
                <View style={styles.googleIconWrapper}>
                  <GoogleIcon size={19} />
                </View>
                <Text style={styles.googleButtonText}>Login With Google</Text>
              </TouchableOpacity>
            </View>

            {/* Footer Navigation */}
            <View style={styles.footerRow}>
              <Text style={styles.footerPrompt}>Have Any Account? </Text>
              <TouchableOpacity
                onPress={() => router.push('/(auth)/signup')}
                activeOpacity={0.7}>
                <Text style={styles.footerLink}>SignUp</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* Loading Overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <View style={styles.loadingIconCircle}>
              <Ionicons name="bag-handle" size={28} color={BrandColors.white} />
            </View>
            <ActivityIndicator size="small" color={BrandColors.primary} style={{ marginVertical: 8 }} />
            <Text style={styles.loadingText}>Signing in..</Text>
          </View>
        </View>
      )}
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
  bottomLeftWave: {
    position: 'absolute',
    bottom: -90,
    left: -70,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: '#F8F9FB',
    zIndex: 1,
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
  guestBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.cardGray,
  },
  guestBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.secondaryText,
  },
  scrollContent: {
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.medium,
    paddingBottom: Platform.select({ ios: 40, android: 80 }),
    flexGrow: 1,
  },
  headlineContainer: {
    marginTop: Spacing.small,
    marginBottom: Spacing.large,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: BrandColors.heading,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: BrandColors.secondaryText,
    marginTop: 6,
  },
  formContainer: {
    gap: Spacing.medium,
  },
  fieldBlock: {
    gap: 5,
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
  },
  inputWrapperFocused: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFFFFF',
  },
  inputWrapperError: {
    borderColor: '#EF4444',
    backgroundColor: '#FFF8F8',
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
  validationMessageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingLeft: 12,
    marginTop: 2,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '600',
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: Spacing.small,
  },
  forgotPasswordText: {
    fontSize: 13,
    color: BrandColors.primary,
    fontWeight: '700',
  },
  orangeButton: {
    backgroundColor: BrandColors.primary,
    height: 54,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  orangeButtonDisabled: {
    opacity: 0.75,
  },
  orangeButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: 0.3,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.medium,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: BrandColors.border,
  },
  dividerText: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    paddingHorizontal: Spacing.medium,
    fontWeight: '600',
  },
  googleButton: {
    backgroundColor: BrandColors.cardGray,
    height: 52,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BrandColors.border,
  },
  googleIconWrapper: {
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.huge,
    paddingBottom: Spacing.medium,
  },
  footerPrompt: {
    fontSize: 14,
    color: BrandColors.secondaryText,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.primary,
    textDecorationLine: 'underline',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  loadingCard: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.extraLarge,
  },
  loadingIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.small,
    ...Shadows.primaryBtn,
  },
  loadingText: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.heading,
  },
});
