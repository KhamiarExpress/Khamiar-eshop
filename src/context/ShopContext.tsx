import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, Product } from '@/data/mockData';
import {
  getSavedSession,
  saveNewAccount,
  authenticateAccount,
  updateUserAvatar,
  clearSession,
} from '@/services/authStorage';

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  isLoggedIn: boolean;
}

interface ShopContextType {
  products: Product[];
  wishlist: string[];
  cart: CartItem[];
  user: User | null;
  isAuthLoading: boolean;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addToCart: (product: Product, size: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  login: (email: string, password?: string, name?: string) => Promise<User>;
  signup: (name: string, email: string, password?: string) => Promise<User>;
  logout: () => Promise<void>;
  updateAvatar: (avatarUri: string) => Promise<User | null>;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [products] = useState<Product[]>(PRODUCTS);
  const [wishlist, setWishlist] = useState<string[]>(['prod-3']);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Load saved session on app mount from persistent storage
  useEffect(() => {
    async function hydrateSession() {
      try {
        const saved = await getSavedSession();
        if (saved) {
          setUser(saved);
        }
      } catch (err) {
        console.error('Failed to hydrate session:', err);
      } finally {
        setIsAuthLoading(false);
      }
    }
    hydrateSession();
  }, []);

  const [cart, setCart] = useState<CartItem[]>([
    {
      product: PRODUCTS[0],
      size: 'S',
      color: '#5B1E29',
      quantity: 1,
    },
  ]);

  const login = async (email: string, password?: string) => {
    const authenticated = await authenticateAccount(email, password);
    setUser(authenticated);
    return authenticated;
  };

  const signup = async (name: string, email: string, password?: string) => {
    const newAccount = await saveNewAccount(name, email, password);
    setUser(newAccount);
    return newAccount;
  };

  const logout = async () => {
    await clearSession();
    setUser(null);
  };

  const updateAvatar = async (avatarUri: string) => {
    const updated = await updateUserAvatar(avatarUri);
    if (updated) {
      setUser(updated);
      return updated;
    }
    const nextUser: User = user
      ? { ...user, avatar: avatarUri }
      : { name: 'User', email: '', avatar: avatarUri, isLoggedIn: true };
    setUser(nextUser);
    return nextUser;
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const addToCart = (product: Product, size: string, color: string, quantity: number) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.color === color
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      }
      return [...prev, { product, size, color, quantity }];
    });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size && item.color === color)
      )
    );
  };

  const updateQuantity = (productId: string, size: string, color: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.size === size && item.color === color) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        products,
        wishlist,
        cart,
        user,
        isAuthLoading,
        toggleWishlist,
        isWishlisted,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        login,
        signup,
        logout,
        updateAvatar,
      }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}
