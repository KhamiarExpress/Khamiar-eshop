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

export default function SignUpScreen() {
  const router = useRouter();
  const { signup } = useShop();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [retypePassword, setRetypePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRetypePassword, setShowRetypePassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = () => {
    setIsLoading(true);
    setTimeout(() => {
      signup(name || 'Jobby Miller', email || 'jobby@avex.com');
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Decorative Organic Fluid Blobs from the design */}
      <View style={styles.topRightBlob} />
      <View style={styles.topRightInnerBlob} />
      <View style={styles.bottomLeftBlob} />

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

            <TouchableOpacity
              onPress={() => router.replace('/(tabs)')}
              activeOpacity={0.7}
              style={styles.guestBtn}>
              <Text style={styles.guestBtnText}>Skip</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {/* Welcoming Headline */}
            <View style={styles.headlineContainer}>
              <Text style={styles.title}>
                Hey,{'\n'}Let&apos;s Sign Up!
              </Text>
            </View>

            {/* Form Fields: Translucent Frosted Glass Pills */}
            <View style={styles.formContainer}>
              {/* Full Name */}
              <View style={styles.inputWrapper}>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Full Name"
                  placeholderTextColor="rgba(255, 255, 255, 0.72)"
                  autoCapitalize="words"
                  style={styles.textInput}
                />
                <Feather
                  name="user"
                  size={18}
                  color="rgba(255, 255, 255, 0.85)"
                  style={styles.inputRightIcon}
                />
              </View>

              {/* Email */}
              <View style={styles.inputWrapper}>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email"
                  placeholderTextColor="rgba(255, 255, 255, 0.72)"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.textInput}
                />
                <Feather
                  name="mail"
                  size={18}
                  color="rgba(255, 255, 255, 0.85)"
                  style={styles.inputRightIcon}
                />
              </View>

              {/* Password */}
              <View style={styles.inputWrapper}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  placeholderTextColor="rgba(255, 255, 255, 0.72)"
                  secureTextEntry={!showPassword}
                  style={styles.textInput}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  activeOpacity={0.7}
                  style={styles.inputRightIcon}>
                  <Feather
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={18}
                    color="rgba(255, 255, 255, 0.85)"
                  />
                </TouchableOpacity>
              </View>

              {/* Retype Password */}
              <View style={styles.inputWrapper}>
                <TextInput
                  value={retypePassword}
                  onChangeText={setRetypePassword}
                  placeholder="Retype Password"
                  placeholderTextColor="rgba(255, 255, 255, 0.72)"
                  secureTextEntry={!showRetypePassword}
                  style={styles.textInput}
                />
                <TouchableOpacity
                  onPress={() => setShowRetypePassword(!showRetypePassword)}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  activeOpacity={0.7}
                  style={styles.inputRightIcon}>
                  <Feather
                    name={showRetypePassword ? 'eye' : 'eye-off'}
                    size={18}
                    color="rgba(255, 255, 255, 0.85)"
                  />
                </TouchableOpacity>
              </View>

              {/* Primary Action Button: Solid Pure White Pill */}
              <TouchableOpacity
                style={styles.whiteButton}
                onPress={handleSignUp}
                activeOpacity={0.9}
                disabled={isLoading}>
                <Text style={styles.whiteButtonText}>Sign Up →</Text>
              </TouchableOpacity>

              {/* Divider: Or Login With */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Or Sign Up With</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Google Pill Button */}
              <TouchableOpacity
                style={styles.googleButton}
                onPress={handleSignUp}
                activeOpacity={0.9}>
                <Ionicons name="logo-google" size={19} color="#EA4335" style={{ marginRight: 8 }} />
                <Text style={styles.googleButtonText}>Login With Google</Text>
              </TouchableOpacity>
            </View>

            {/* Footer Navigation */}
            <View style={styles.footerRow}>
              <Text style={styles.footerPrompt}>Have Any Account? </Text>
              <TouchableOpacity
                onPress={() => router.push('/(auth)/login')}
                activeOpacity={0.7}>
                <Text style={styles.footerLink}>Login</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* Loading Overlay State (from design Image 3) */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <View style={styles.loadingIconCircle}>
              <Ionicons name="bag-handle" size={28} color={BrandColors.primary} />
            </View>
            <ActivityIndicator size="small" color={BrandColors.white} style={{ marginVertical: 8 }} />
            <Text style={styles.loadingText}>Loading..</Text>
          </View>
        </View>
      )}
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
  /* Fluid Blobs from the reference design */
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
  bottomLeftBlob: {
    position: 'absolute',
    bottom: -90,
    left: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#FF691A',
    opacity: 0.7,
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
  guestBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  guestBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.white,
  },
  scrollContent: {
    paddingHorizontal: Spacing.extraLarge,
    paddingTop: Spacing.large,
    paddingBottom: Spacing.extraLarge,
    flexGrow: 1,
    justifyContent: 'center',
  },
  headlineContainer: {
    marginBottom: Spacing.large,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: BrandColors.white,
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  formContainer: {
    gap: Spacing.medium,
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
    marginTop: Spacing.small,
    ...Shadows.card,
  },
  whiteButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FF5400',
    letterSpacing: 0.2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.medium,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
  },
  dividerText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.82)',
    paddingHorizontal: Spacing.medium,
    fontWeight: '600',
  },
  googleButton: {
    backgroundColor: BrandColors.white,
    height: 52,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.card,
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.large,
    paddingBottom: Spacing.medium,
  },
  footerPrompt: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.white,
    textDecorationLine: 'underline',
  },
  /* Loading Overlay */
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(20, 20, 24, 0.65)',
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
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: BrandColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.small,
    ...Shadows.card,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.white,
    letterSpacing: 0.5,
  },
});
