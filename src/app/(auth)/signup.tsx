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

export default function SignUpScreen() {
  const router = useRouter();
  const { signup } = useShop();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSignUp = () => {
    setIsLoading(true);
    setTimeout(() => {
      signup(name || 'Jobby', email || 'jobby@avex.com');
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 650);
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        {/* Top Navigation */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="arrow-left" size={20} color={BrandColors.heading} />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Brand Header */}
          <View style={styles.brandContainer}>
            <View style={styles.logoBadge}>
              <Ionicons name="bag-handle" size={24} color={BrandColors.white} />
            </View>
            <Text style={styles.brandName}>AVEX</Text>
          </View>

          {/* Heading */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Account ✨</Text>
            <Text style={styles.subtitle}>
              Sign up to unlock special member pricing, track global orders, and enjoy fast checkout.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'name' && styles.inputWrapperFocused,
                ]}>
                <Feather
                  name="user"
                  size={19}
                  color={focusedField === 'name' ? BrandColors.primary : BrandColors.secondaryText}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Jobby Miller"
                  placeholderTextColor={BrandColors.mutedText}
                  autoCapitalize="words"
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.textInput}
                />
              </View>
            </View>

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'email' && styles.inputWrapperFocused,
                ]}>
                <Feather
                  name="mail"
                  size={19}
                  color={focusedField === 'email' ? BrandColors.primary : BrandColors.secondaryText}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="name@example.com"
                  placeholderTextColor={BrandColors.mutedText}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.textInput}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'password' && styles.inputWrapperFocused,
                ]}>
                <Feather
                  name="lock"
                  size={19}
                  color={focusedField === 'password' ? BrandColors.primary : BrandColors.secondaryText}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="At least 8 characters"
                  placeholderTextColor={BrandColors.mutedText}
                  secureTextEntry={!showPassword}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.textInput}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  activeOpacity={0.7}>
                  <Feather
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={18}
                    color={BrandColors.secondaryText}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Terms & Conditions Checkbox */}
            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => setAgreeTerms(!agreeTerms)}
              activeOpacity={0.8}>
              <View style={[styles.checkbox, agreeTerms && styles.checkboxActive]}>
                {agreeTerms && <Feather name="check" size={12} color={BrandColors.white} />}
              </View>
              <Text style={styles.termsText}>
                I agree to Avex&apos;s{' '}
                <Text style={styles.termsHighlight}>Terms of Service</Text> and{' '}
                <Text style={styles.termsHighlight}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            {/* Create Account Primary Button */}
            <TouchableOpacity
              style={[
                styles.primaryButton,
                (!agreeTerms || isLoading) && styles.primaryButtonDisabled,
              ]}
              onPress={handleSignUp}
              disabled={!agreeTerms || isLoading}
              activeOpacity={0.88}>
              {isLoading ? (
                <ActivityIndicator color={BrandColors.white} />
              ) : (
                <Text style={styles.primaryButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or sign up with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Logins */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={handleSignUp}
                activeOpacity={0.8}>
                <Ionicons name="logo-google" size={20} color="#EA4335" />
                <Text style={styles.socialText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={handleSignUp}
                activeOpacity={0.8}>
                <Ionicons name="logo-apple" size={21} color={BrandColors.heading} />
                <Text style={styles.socialText}>Apple</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer Link to Sign In */}
          <View style={styles.footerRow}>
            <Text style={styles.footerPrompt}>Already have an account?</Text>
            <TouchableOpacity
              onPress={() => router.push('/(auth)/login')}
              activeOpacity={0.7}>
              <Text style={styles.footerLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.tiny,
    paddingBottom: Spacing.extraLarge,
  },
  brandContainer: {
    alignItems: 'center',
    marginVertical: Spacing.small,
  },
  logoBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
    marginBottom: 6,
  },
  brandName: {
    fontSize: 14,
    fontWeight: '900',
    color: BrandColors.heading,
    letterSpacing: 2,
  },
  header: {
    alignItems: 'center',
    marginVertical: Spacing.medium,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: BrandColors.heading,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: Spacing.small,
  },
  form: {
    marginTop: Spacing.small,
  },
  inputGroup: {
    marginBottom: Spacing.regular,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    marginBottom: 7,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.lightGray,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.regular,
    height: 52,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputWrapperFocused: {
    borderColor: BrandColors.primary,
    backgroundColor: BrandColors.white,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: BrandColors.heading,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginVertical: Spacing.small,
  },
  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: BrandColors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  checkboxActive: {
    backgroundColor: BrandColors.primary,
    borderColor: BrandColors.primary,
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    color: BrandColors.secondaryText,
    lineHeight: 18,
  },
  termsHighlight: {
    fontWeight: '700',
    color: BrandColors.primary,
  },
  primaryButton: {
    backgroundColor: BrandColors.primary,
    height: 54,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.large,
    ...Shadows.primaryBtn,
  },
  primaryButtonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.white,
    letterSpacing: 0.2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.large,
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
    fontWeight: '500',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.medium,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BrandColors.lightGray,
    height: 48,
    borderRadius: BorderRadius.lg,
    gap: 8,
  },
  socialText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.extraLarge,
  },
  footerPrompt: {
    fontSize: 13,
    color: BrandColors.secondaryText,
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.primary,
  },
});
