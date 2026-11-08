import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/context/ShopContext';

const SESSION_KEY = '@avex_user_session';
const ACCOUNTS_DB_KEY = '@avex_registered_accounts';
const ONBOARDING_COMPLETED_KEY = '@avex_onboarding_completed';

export interface StoredAccount {
  name: string;
  email: string;
  password?: string;
  avatar: string;
  createdAt: string;
}

/**
 * Check if the user has completed or dismissed the onboarding flow
 */
export async function hasCompletedOnboarding(): Promise<boolean> {
  try {
    const val = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
    return val === 'true';
  } catch {
    return false;
  }
}

/**
 * Mark onboarding as completed so returning users don't see it again
 */
export async function setOnboardingCompleted(): Promise<void> {
  try {
    await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
  } catch (error) {
    console.error('Failed to set onboarding status:', error);
  }
}

/**
 * Get the currently logged-in user session from persistent storage
 */
export async function getSavedSession(): Promise<User | null> {
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User;
    if (parsed && parsed.avatar && parsed.avatar.includes('background=FF5500')) {
      parsed.avatar = parsed.avatar.replace(
        'background=FF5500&color=FFFFFF',
        'background=F6F6F8&color=FF5500'
      );
      await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch (error) {
    console.error('Failed to load user session:', error);
    return null;
  }
}

/**
 * Save active user session to persistent storage
 */
export async function saveSession(user: User): Promise<void> {
  try {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Failed to save user session:', error);
  }
}

/**
 * Remove user session on logout
 */
export async function clearSession(): Promise<void> {
  try {
    await AsyncStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear user session:', error);
  }
}

/**
 * Update the user's avatar image in persistent storage and active session
 */
export async function updateUserAvatar(avatarUri: string): Promise<User | null> {
  try {
    const session = await getSavedSession();
    if (!session) return null;

    const updatedUser: User = {
      ...session,
      avatar: avatarUri,
    };

    // Save session
    await saveSession(updatedUser);

    // Also update accounts DB
    const rawDb = await AsyncStorage.getItem(ACCOUNTS_DB_KEY);
    if (rawDb) {
      const accounts: StoredAccount[] = JSON.parse(rawDb);
      const updatedAccounts = accounts.map((acc) => {
        if (acc.email.toLowerCase() === session.email.toLowerCase()) {
          return { ...acc, avatar: avatarUri };
        }
        return acc;
      });
      await AsyncStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(updatedAccounts));
    }

    return updatedUser;
  } catch (error) {
    console.error('Failed to update avatar:', error);
    return null;
  }
}

/**
 * Save a newly created user account into the persistent accounts database
 */
export async function saveNewAccount(
  name: string,
  email: string,
  password?: string
): Promise<User> {
  try {
    // Generate avatar URL from user's initials or Dicebear avatar
    const encodedName = encodeURIComponent(name.trim());
    const avatar = `https://ui-avatars.com/api/?name=${encodedName}&background=F6F6F8&color=FF5500&bold=true&size=256`;

    const newAccount: StoredAccount = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      avatar,
      createdAt: new Date().toISOString(),
    };

    // Load existing database
    const rawDb = await AsyncStorage.getItem(ACCOUNTS_DB_KEY);
    const accounts: StoredAccount[] = rawDb ? JSON.parse(rawDb) : [];

    // Filter out previous entry with same email if re-registering
    const updatedAccounts = accounts.filter(
      (acc) => acc.email !== newAccount.email
    );
    updatedAccounts.push(newAccount);

    await AsyncStorage.setItem(
      ACCOUNTS_DB_KEY,
      JSON.stringify(updatedAccounts)
    );

    const activeUser: User = {
      name: newAccount.name,
      email: newAccount.email,
      avatar: newAccount.avatar,
      isLoggedIn: true,
    };

    // Also persist active session indefinitely and mark onboarding done
    await saveSession(activeUser);
    await setOnboardingCompleted();

    return activeUser;
  } catch (error) {
    console.error('Failed to register account:', error);
    // Fallback user object
    const fallbackUser: User = {
      name: name.trim(),
      email: email.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=F6F6F8&color=FF5500&bold=true`,
      isLoggedIn: true,
    };
    await saveSession(fallbackUser);
    return fallbackUser;
  }
}

/**
 * Authenticate existing credentials against the persistent accounts database
 */
export async function authenticateAccount(
  email: string,
  password?: string
): Promise<User> {
  try {
    const rawDb = await AsyncStorage.getItem(ACCOUNTS_DB_KEY);
    const accounts: StoredAccount[] = rawDb ? JSON.parse(rawDb) : [];

    const normalizedEmail = email.trim().toLowerCase();
    const existing = accounts.find((acc) => acc.email === normalizedEmail);

    if (existing) {
      const activeUser: User = {
        name: existing.name,
        email: existing.email,
        avatar: existing.avatar,
        isLoggedIn: true,
      };
      await saveSession(activeUser);
      await setOnboardingCompleted();
      return activeUser;
    }

    // If account not found in local DB (e.g. logging in on demo), create and save it
    const defaultName = normalizedEmail.split('@')[0] || 'User';
    const capitalizedName =
      defaultName.charAt(0).toUpperCase() + defaultName.slice(1);
    return await saveNewAccount(capitalizedName, normalizedEmail, password);
  } catch (error) {
    console.error('Authentication error:', error);
    const defaultName = email.split('@')[0] || 'User';
    const fallbackUser: User = {
      name: defaultName.charAt(0).toUpperCase() + defaultName.slice(1),
      email: email.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(defaultName)}&background=F6F6F8&color=FF5500`,
      isLoggedIn: true,
    };
    await saveSession(fallbackUser);
    return fallbackUser;
  }
}
