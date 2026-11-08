import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { ShopProvider } from '@/context/ShopContext';
import { OfflineNotice } from '@/components/OfflineNotice';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <ShopProvider>
      <StatusBar style="dark" />
      <OfflineNotice />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/signup" />
        <Stack.Screen name="(auth)/forgot-password" />
        <Stack.Screen name="(auth)/account-success" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="product/[id]" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="address/index" />
        <Stack.Screen name="address/add" />
        <Stack.Screen name="order-success" />
        <Stack.Screen name="orders/index" />
        <Stack.Screen name="orders/[id]" />
        <Stack.Screen name="orders/track" />
        <Stack.Screen name="wishlist" />
        <Stack.Screen name="wallet" />
        <Stack.Screen name="coupons" />
        <Stack.Screen name="membership" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="reviews/[productId]" />
        <Stack.Screen name="reviews/write" />
        <Stack.Screen
          name="cart"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
      </Stack>
    </ShopProvider>
  );
}
