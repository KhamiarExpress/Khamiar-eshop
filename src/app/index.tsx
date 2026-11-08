import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useShop } from '@/context/ShopContext';
import { hasCompletedOnboarding } from '@/services/authStorage';
import { BrandColors } from '@/constants/theme';

export default function Index() {
  const { user, isAuthLoading } = useShop();
  const [onboardingChecked, setOnboardingChecked] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    async function checkFirstTimeUser() {
      try {
        const completed = await hasCompletedOnboarding();
        setShowOnboarding(!completed);
      } catch {
        setShowOnboarding(false);
      } finally {
        setOnboardingChecked(true);
      }
    }
    checkFirstTimeUser();
  }, []);

  // While restoring persistent session from storage, show clean loading view
  if (isAuthLoading || !onboardingChecked) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={BrandColors.primary} />
      </View>
    );
  }

  // 1. If user has a valid saved session, take them directly into the app dashboard & account
  if (user && user.isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  // 2. If it is a brand-new install that hasn't completed onboarding yet, show onboarding
  if (showOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  // 3. Returning user who previously dismissed onboarding or logged out goes straight to dashboard
  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
