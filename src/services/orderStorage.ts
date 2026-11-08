import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem } from '@/context/ShopContext';
import { PRODUCTS } from '@/data/mockData';

export interface ShippingAddress {
  id: string;
  fullName: string;
  phoneNumber: string;
  region: string;
  district: string;
  street: string;
  isDefault: boolean;
}

export interface PlacedOrder {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  trackingNumber: string;
  estimatedDelivery: string;
}

const ADDRESSES_KEY = '@avex_shipping_addresses';
const ORDERS_KEY = '@avex_orders_history';

export const INITIAL_ADDRESSES: ShippingAddress[] = [
  {
    id: 'addr-1',
    fullName: 'Eliah Hango',
    phoneNumber: '+255 754 892 103',
    region: 'Dar es Salaam',
    district: 'Kinondoni',
    street: 'Sam Nujoma Rd, Mwenge Tower Apt 4B',
    isDefault: true,
  },
  {
    id: 'addr-2',
    fullName: 'Eliah Hango (Work)',
    phoneNumber: '+255 754 892 103',
    region: 'Dar es Salaam',
    district: 'Ilala',
    street: 'Ohio Street, Posta Central Hub',
    isDefault: false,
  },
];

export const INITIAL_ORDERS: PlacedOrder[] = [
  {
    id: 'AVX-893012',
    date: 'Nov 8, 2026',
    items: [
      {
        product: PRODUCTS[0],
        size: 'Standard Fit',
        color: '#1E293B',
        quantity: 1,
      },
    ],
    subtotal: 35592,
    shippingFee: 0,
    discount: 0,
    total: 35592,
    shippingAddress: INITIAL_ADDRESSES[0],
    paymentMethod: 'M-Pesa (Vodacom)',
    status: 'Processing',
    trackingNumber: 'TZ-AVX-8930129',
    estimatedDelivery: 'Nov 12, 2026',
  },
  {
    id: 'AVX-762940',
    date: 'Nov 4, 2026',
    items: [
      {
        product: PRODUCTS[4],
        size: '45mm',
        color: '#FF5500',
        quantity: 1,
      },
      {
        product: PRODUCTS[2],
        size: '8-in-1 Pro',
        color: '#4B5563',
        quantity: 1,
      },
    ],
    subtotal: 78029,
    shippingFee: 0,
    discount: 10000,
    total: 68029,
    shippingAddress: INITIAL_ADDRESSES[0],
    paymentMethod: 'Tigo Pesa',
    status: 'Shipped',
    trackingNumber: 'TZ-AVX-7629401',
    estimatedDelivery: 'Nov 9, 2026',
  },
  {
    id: 'AVX-619283',
    date: 'Oct 28, 2026',
    items: [
      {
        product: PRODUCTS[5],
        size: 'US 10',
        color: '#111827',
        quantity: 1,
      },
    ],
    subtotal: 45000,
    shippingFee: 0,
    discount: 0,
    total: 45000,
    shippingAddress: INITIAL_ADDRESSES[1],
    paymentMethod: 'Credit / Debit Card',
    status: 'Delivered',
    trackingNumber: 'TZ-AVX-6192834',
    estimatedDelivery: 'Nov 1, 2026',
  },
];

export async function getSavedAddresses(): Promise<ShippingAddress[]> {
  try {
    const raw = await AsyncStorage.getItem(ADDRESSES_KEY);
    if (!raw) {
      await AsyncStorage.setItem(ADDRESSES_KEY, JSON.stringify(INITIAL_ADDRESSES));
      return INITIAL_ADDRESSES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ADDRESSES;
  }
}

export async function saveAddresses(addresses: ShippingAddress[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
  } catch (err) {
    console.error('Failed to save addresses:', err);
  }
}

export async function getSavedOrders(): Promise<PlacedOrder[]> {
  try {
    const raw = await AsyncStorage.getItem(ORDERS_KEY);
    if (!raw) {
      await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ORDERS;
  }
}

export async function saveOrders(orders: PlacedOrder[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to save orders:', err);
  }
}
