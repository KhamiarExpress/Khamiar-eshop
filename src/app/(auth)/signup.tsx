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

  const handleSignUp = () => {
    setIsLoading(true);
    setTimeout(() => {
      signup(name || 'Johan Orindo', email || 'joedoe75@gmail.com');
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 650);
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
            <Text style={styles.cardTitle}>Create an Account?</Text>

            {/* Form Fields */}
            <View style={styles.form}>
              {/* Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Name</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Johan orindo"
                    placeholderTextColor="#A0A5B1"
                    autoCapitalize="words"
                    style={styles.inputField}
                  />
                </View>
              </View>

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

              {/* Terms Checkbox */}
              <TouchableOpacity
                style={styles.termsRow}
                onPress={() => setAgreeTerms(!agreeTerms)}
                activeOpacity={0.8}>
                <View style={[styles.checkbox, agreeTerms && styles.checkboxActive]}>
                  {agreeTerms && (
                    <Feather name="check" size={11} color={BrandColors.white} />
                  )}
                </View>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text style={styles.termsHighlight}>Terms of Service</Text>
                </Text>
              </TouchableOpacity>

              {/* Primary Action Button (Brand Orange) */}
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
                  <Text style={styles.primaryButtonText}>Create account</Text>
                )}
              </TouchableOpacity>

              {/* Social Login Section */}
              <Text style={styles.socialPrompt}>Or Sign in with</Text>

              <View style={styles.socialIconsRow}>
                {/* Facebook */}
                <TouchableOpacity
                  style={styles.socialCircle}
                  onPress={handleSignUp}
                  activeOpacity={0.8}
                  accessibilityLabel="Sign up with Facebook">
                  <Ionicons name="logo-facebook" size={20} color="#1877F2" />
                </TouchableOpacity>

                {/* Google */}
                <TouchableOpacity
                  style={styles.socialCircle}
                  onPress={handleSignUp}
                  activeOpacity={0.8}
                  accessibilityLabel="Sign up with Google">
                  <Ionicons name="logo-google" size={19} color="#EA4335" />
                </TouchableOpacity>

                {/* Apple */}
                <TouchableOpacity
                  style={styles.socialCircle}
                  onPress={handleSignUp}
                  activeOpacity={0.8}
                  accessibilityLabel="Sign up with Apple">
                  <Ionicons name="logo-apple" size={20} color="#111827" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Under Card Navigation */}
          <View style={styles.bottomNavRow}>
            <Text style={styles.switchPrompt}>Already have an account?</Text>
            <TouchableOpacity
              onPress={() => router.push('/(auth)/login')}
              activeOpacity={0.7}>
              <Text style={styles.switchLink}>Login</Text>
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
  cardTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: BrandColors.heading,
    textAlign: 'center',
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
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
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
  termsText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  termsHighlight: {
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
    opacity: 0.65,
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
});
