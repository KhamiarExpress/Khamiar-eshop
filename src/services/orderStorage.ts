import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem } from '@/context/ShopContext';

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
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveOrders(orders: PlacedOrder[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to save orders:', err);
  }
}
