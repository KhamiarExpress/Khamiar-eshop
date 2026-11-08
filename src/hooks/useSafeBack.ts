import { useRouter } from 'expo-router';

/**
 * Hook providing safe back navigation.
 * If there is a screen to go back to, it calls router.back().
 * Otherwise, it navigates to the fallback route (defaulting to '/(tabs)')
 * without triggering unhandled 'GO_BACK' warnings.
 */
export function useSafeBack(fallbackRoute: string = '/(tabs)') {
  const router = useRouter();

  return () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallbackRoute as any);
    }
  };
}
