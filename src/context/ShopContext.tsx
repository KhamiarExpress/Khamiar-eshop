import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, Product } from '@/data/mockData';
import {
  getSavedSession,
  saveNewAccount,
  authenticateAccount,
  updateUserAvatar,
  clearSession,
} from '@/services/authStorage';
import {
  ShippingAddress,
  PlacedOrder,
  getSavedAddresses,
  saveAddresses,
  getSavedOrders,
  saveOrders,
} from '@/services/orderStorage';

export { ShippingAddress, PlacedOrder };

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
  addresses: ShippingAddress[];
  selectedAddress: ShippingAddress | null;
  selectAddress: (id: string) => void;
  addAddress: (addr: Omit<ShippingAddress, 'id'>) => ShippingAddress;
  deleteAddress: (id: string) => void;
  orders: PlacedOrder[];
  placeOrder: (details: {
    address: ShippingAddress;
    paymentMethod: string;
    shippingFee: number;
    discount: number;
  }) => PlacedOrder;
  cancelOrder: (orderId: string) => void;
  getOrderById: (orderId: string) => PlacedOrder | undefined;
}

function generateOrderId(): string {
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  return `AVX-${randomSuffix}`;
}

function generateTrackingNumber(): string {
  const randomSuffix = Math.floor(1000000 + Math.random() * 9000000);
  return `TZ-AVX-${randomSuffix}`;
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

  const [addresses, setAddresses] = useState<ShippingAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [orders, setOrders] = useState<PlacedOrder[]>([]);

  useEffect(() => {
    getSavedAddresses().then((addrs) => {
      setAddresses(addrs);
      const def = addrs.find((a) => a.isDefault) || addrs[0];
      if (def) setSelectedAddressId(def.id);
    });
    getSavedOrders().then((ordrs) => {
      setOrders(ordrs);
    });
  }, []);

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ||
    addresses.find((a) => a.isDefault) ||
    addresses[0] ||
    null;

  const selectAddress = (id: string) => {
    setSelectedAddressId(id);
  };

  const addAddress = (newAddrData: Omit<ShippingAddress, 'id'>) => {
    const id = `addr-${Date.now()}`;
    const newAddr: ShippingAddress = { ...newAddrData, id };
    const nextAddresses = newAddr.isDefault
      ? [...addresses.map((a) => ({ ...a, isDefault: false })), newAddr]
      : [...addresses, newAddr];
    setAddresses(nextAddresses);
    saveAddresses(nextAddresses);
    setSelectedAddressId(id);
    return newAddr;
  };

  const deleteAddress = (id: string) => {
    const nextAddresses = addresses.filter((a) => a.id !== id);
    setAddresses(nextAddresses);
    saveAddresses(nextAddresses);
    if (selectedAddressId === id) {
      setSelectedAddressId(nextAddresses[0]?.id || null);
    }
  };

  const placeOrder = (details: {
    address: ShippingAddress;
    paymentMethod: string;
    shippingFee: number;
    discount: number;
  }): PlacedOrder => {
    const orderId = generateOrderId();
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const deliveryDate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
    const estDeliveryFormatted = deliveryDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const subtotal = cartTotal;
    const total = Math.max(0, subtotal + details.shippingFee - details.discount);

    const newOrder: PlacedOrder = {
      id: orderId,
      date: dateFormatted,
      items: [...cart],
      subtotal,
      shippingFee: details.shippingFee,
      discount: details.discount,
      total,
      shippingAddress: details.address,
      paymentMethod: details.paymentMethod,
      status: 'Processing',
      trackingNumber: generateTrackingNumber(),
      estimatedDelivery: estDeliveryFormatted,
    };

    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveOrders(nextOrders);
    clearCart();
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    const next = orders.map((o) =>
      o.id === orderId ? { ...o, status: 'Cancelled' as const } : o
    );
    setOrders(next);
    saveOrders(next);
  };

  const getOrderById = (orderId: string) => {
    return orders.find((o) => o.id === orderId);
  };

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
        addresses,
        selectedAddress,
        selectAddress,
        addAddress,
        deleteAddress,
        orders,
        placeOrder,
        cancelOrder,
        getOrderById,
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
