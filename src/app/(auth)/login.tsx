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
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useShop();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      login(email || 'joedoe75@gmail.com', 'Johan Orindo');
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 600);
  };

  const handleGuest = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        {/* Top Header: Circular Back Button & Brand Name */}
        <View style={styles.topHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="chevron-left" size={24} color={BrandColors.heading} />
          </TouchableOpacity>

          <Text style={styles.brandTitle}>Avex</Text>

          <View style={styles.headerRightPlaceholder} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Main White Elevated Card */}
          <View style={styles.card}>
            {/* Card Title */}
            <Text style={styles.welcomeTitle}>
              Welcome to{'\n'}Avex login now!
            </Text>

            {/* Form Fields */}
            <View style={styles.form}>
              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="joedoe75@gmail.com"
                    placeholderTextColor="#A0A5B1"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.inputField}
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••••"
                    placeholderTextColor="#A0A5B1"
                    secureTextEntry={!showPassword}
                    style={styles.inputField}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    activeOpacity={0.7}
                    style={styles.eyeIconBtn}>
                    <Feather
                      name={showPassword ? 'eye' : 'eye-off'}
                      size={17}
                      color="#9E9E9E"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Remember Me & Forget Password Row */}
              <View style={styles.optionsRow}>
                <TouchableOpacity
                  style={styles.rememberRow}
                  onPress={() => setRememberMe(!rememberMe)}
                  activeOpacity={0.8}>
                  <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
                    {rememberMe && (
                      <Feather name="check" size={11} color={BrandColors.white} />
                    )}
                  </View>
                  <Text style={styles.rememberText}>Remember me</Text>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={styles.forgotText}>Forget password?</Text>
                </TouchableOpacity>
              </View>

              {/* Primary Action Button (Brand Orange) */}
              <TouchableOpacity
                style={[styles.primaryButton, isLoading && styles.primaryButtonDisabled]}
                onPress={handleLogin}
                disabled={isLoading}
                activeOpacity={0.88}>
                {isLoading ? (
                  <ActivityIndicator color={BrandColors.white} />
                ) : (
                  <Text style={styles.primaryButtonText}>Login</Text>
                )}
              </TouchableOpacity>

              {/* Social Login Section */}
              <Text style={styles.socialPrompt}>Or Sign in with</Text>

              <View style={styles.socialIconsRow}>
                {/* Facebook */}
                <TouchableOpacity
                  style={styles.socialCircle}
                  onPress={handleLogin}
                  activeOpacity={0.8}
                  accessibilityLabel="Sign in with Facebook">
                  <Ionicons name="logo-facebook" size={20} color="#1877F2" />
                </TouchableOpacity>

                {/* Google */}
                <TouchableOpacity
                  style={styles.socialCircle}
                  onPress={handleLogin}
                  activeOpacity={0.8}
                  accessibilityLabel="Sign in with Google">
                  <Ionicons name="logo-google" size={19} color="#EA4335" />
                </TouchableOpacity>

                {/* Apple */}
                <TouchableOpacity
                  style={styles.socialCircle}
                  onPress={handleLogin}
                  activeOpacity={0.8}
                  accessibilityLabel="Sign in with Apple">
                  <Ionicons name="logo-apple" size={20} color="#111827" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Under Card Actions */}
          <View style={styles.bottomNavRow}>
            <Text style={styles.switchPrompt}>Don&apos;t have an account?</Text>
            <TouchableOpacity
              onPress={() => router.push('/(auth)/signup')}
              activeOpacity={0.7}>
              <Text style={styles.switchLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={handleGuest}
            activeOpacity={0.7}
            style={styles.guestLinkContainer}>
            <Text style={styles.guestLinkText}>Continue as guest</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF2F7',
  },
  topHeader: {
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
    backgroundColor: BrandColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.soft,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: BrandColors.primary,
    letterSpacing: -0.3,
  },
  headerRightPlaceholder: {
    width: 42,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.medium,
    paddingBottom: Spacing.extraLarge,
  },
  card: {
    backgroundColor: BrandColors.white,
    borderRadius: 34,
    paddingVertical: 32,
    paddingHorizontal: 22,
    ...Shadows.card,
  },
  welcomeTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: BrandColors.heading,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: Spacing.large,
    letterSpacing: -0.2,
  },
  form: {
    gap: Spacing.regular,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3F3F46',
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F4F7',
    borderRadius: 14,
    height: 50,
    paddingHorizontal: Spacing.regular,
  },
  inputField: {
    flex: 1,
    fontSize: 14,
    color: BrandColors.heading,
  },
  eyeIconBtn: {
    padding: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 17,
    height: 17,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxActive: {
    backgroundColor: BrandColors.primary,
    borderColor: BrandColors.primary,
  },
  rememberText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  primaryButton: {
    backgroundColor: BrandColors.primary,
    height: 52,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.small,
    ...Shadows.primaryBtn,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.white,
    letterSpacing: 0.2,
  },
  socialPrompt: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: Spacing.medium,
    fontWeight: '500',
  },
  socialIconsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: 4,
  },
  socialCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F4F5F8',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.soft,
  },
  bottomNavRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.large,
  },
  switchPrompt: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  switchLink: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  guestLinkContainer: {
    alignSelf: 'center',
    marginTop: Spacing.small,
    paddingVertical: 4,
  },
  guestLinkText: {
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
});
