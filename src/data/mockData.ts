export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  soldCount?: string;
  badgeText?: 'Choice' | 'Avex Deal' | 'SuperDeal' | 'Hot' | '11.11 Sale';
  voucherText?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  sizes: string[];
  colors: {
    name: string;
    value: string;
  }[];
  description: string;
  isPopular?: boolean;
  isFavorite?: boolean;
}

export function formatTSh(amount: number): string {
  return `TSh ${Math.round(amount).toLocaleString('en-US')}`;
}

export interface CategoryItem {
  id: string;
  name: string;
  startingPrice: string;
  image: string;
}

export const USER_PROFILE = {
  name: 'Jobby',
  greeting: 'Good Morning',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  unreadNotifications: 2,
};

export interface PromoBannerItem {
  id: string;
  tag: string;
  headline: string;
  buttonText: string;
  buttonColor: string;
  image: string;
  gradient: [string, string];
  targetRoute?: string;
}

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: 'promo-1',
    tag: 'Special Offer',
    headline: 'Enjoy up to\n40% off in our\nspecial sale!',
    buttonText: 'Shop Now',
    buttonColor: '#FFFFFF',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
    gradient: ['#F6F6F8', '#EDEDF1'],
    targetRoute: '/(tabs)/shop',
  },
  {
    id: 'promo-2',
    tag: 'Mega Deal',
    headline: 'Mega Discount!\nSave up to 65%\non electronics',
    buttonText: 'Grab Deals',
    buttonColor: '#FFFFFF',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    gradient: ['#F7F7F9', '#ECECEF'],
    targetRoute: '/product/prod-sony',
  },
  {
    id: 'promo-3',
    tag: 'Welcome Voucher',
    headline: 'Get TSh 10,000\noff your first\norder today!',
    buttonText: 'Claim Voucher',
    buttonColor: '#FFFFFF',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    gradient: ['#F6F6F8', '#EDEDF1'],
    targetRoute: '/(tabs)/shop',
  },
  {
    id: 'promo-4',
    tag: 'Free Express Delivery',
    headline: 'Free Shipping +\n50% OFF trending\nfashion styles!',
    buttonText: 'Explore Now',
    buttonColor: '#FFFFFF',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
    gradient: ['#F7F7F9', '#ECECEF'],
    targetRoute: '/(tabs)/shop',
  },
];

// Backwards compatibility export
export const PROMO_BANNER = PROMO_BANNERS[0];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-1',
    name: 'Swimsuits',
    startingPrice: 'From TSh 18,000',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-2',
    name: 'Dresses',
    startingPrice: 'From TSh 25,000',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-3',
    name: 'Jackets',
    startingPrice: 'From TSh 55,000',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-4',
    name: 'Shoes',
    startingPrice: 'From TSh 45,000',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-5',
    name: 'Watches',
    startingPrice: 'From TSh 65,000',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80',
  },
];

export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  images: {
    uri: string;
  }[];
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 'slide-1',
    title: 'Your Ultimate Shopping &\nPayment Companion',
    subtitle:
      'Shop your favorite brands and split your payments into interest-free installments, or pay later when it suits you.',
    images: [
      { uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    id: 'slide-2',
    title: 'Enjoy Up to 70% Off\nSpecial Deals & Flash Sales',
    subtitle:
      'Discover millions of trending items at factory-direct prices with verified buyer ratings, instant coupons, and daily super discounts.',
    images: [
      { uri: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    id: 'slide-3',
    title: 'Fast Global Delivery &\nBuyer Protection',
    subtitle:
      'Enjoy end-to-end package tracking, 15-day free returns, secure checkout guarantee, and 24/7 dedicated customer support.',
    images: [
      { uri: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80' },
      { uri: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80' },
    ],
  },
];

export const ONBOARDING_COLLAGE_IMAGES = ONBOARDING_SLIDES[0].images;

export const PRODUCTS: Product[] = [
  {
    id: 'prod-sony',
    name: 'Original Sony Air 7 Pro Wireless Earbuds',
    subtitle: 'Touch Control Bluetooth 5.3 Noise Cancelling',
    category: 'Audio',
    price: 35592,
    originalPrice: 75000,
    discountPercent: 53,
    soldCount: '1K+ sold',
    badgeText: 'Choice',
    voucherText: 'One-time offer',
    rating: 4.8,
    reviewsCount: 164,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['Standard Fit'],
    colors: [
      { name: 'Matte Black', value: '#1E293B' },
      { name: 'Pearl White', value: '#FFFFFF' },
    ],
    description:
      'High-fidelity acoustic drivers with active noise cancellation, smart touch sensor control, and up to 36 hours of total playtime with fast USB-C charging case.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-vivo',
    name: 'VIVO Smart AI Audio Glasses 2400W Stereo',
    subtitle: 'Polarized UV400 Bluetooth Audio Glasses',
    category: 'Wearables',
    price: 31832,
    originalPrice: 62000,
    discountPercent: 49,
    soldCount: '318 sold',
    badgeText: 'Choice',
    voucherText: 'TSh 8,850 off on TSh 44,000',
    rating: 4.8,
    reviewsCount: 59,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['Universal'],
    colors: [
      { name: 'Onyx Black', value: '#111827' },
      { name: 'Titanium Blue', value: '#1E3A8A' },
    ],
    description:
      'Next-generation smart eyewear with open-ear directional stereo audio, anti-blue light coating, and hands-free crystal clear voice calls.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-hub',
    name: 'USB C Hub 8 in 1 4K HDMI Multiport Adapter',
    subtitle: 'PD 87W Fast Charge, SD/TF Card Reader, RJ45 LAN',
    category: 'Gadgets',
    price: 13029,
    originalPrice: 39500,
    discountPercent: 67,
    soldCount: '50K+ sold',
    badgeText: 'Avex Deal',
    voucherText: 'Sale -67%',
    rating: 4.9,
    reviewsCount: 1250,
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['8-in-1 Pro'],
    colors: [
      { name: 'Space Gray', value: '#4B5563' },
      { name: 'Silver', value: '#9CA3AF' },
    ],
    description:
      'All-in-one aluminum alloy hub featuring 4K@30Hz HDMI output, 87W Power Delivery passthrough, dual USB 3.0 ports, Gigabit Ethernet, and TF/SD slots.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-cap',
    name: 'Baseball Cap Adjustable Men Vintage Washed Cotton',
    subtitle: 'Breathable Casual Outdoor Sport Hat',
    category: 'Fashion',
    price: 2080,
    originalPrice: 5200,
    discountPercent: 60,
    soldCount: '264 sold',
    badgeText: 'Avex Deal',
    voucherText: 'Sale -60%',
    rating: 4.6,
    reviewsCount: 26,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['One Size (Adjustable)'],
    colors: [
      { name: 'Jet Black', value: '#111827' },
      { name: 'Navy Blue', value: '#1E3A8A' },
      { name: 'Light Grey', value: '#9CA3AF' },
      { name: 'Army Olive', value: '#365314' },
    ],
    description:
      'High-grade distressed cotton fabric with embroidered eyelets, structured curved brim, and adjustable brass buckle for customized comfort.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-watch',
    name: 'Ultra Watch Titanium Rugged Adventure Smartwatch',
    subtitle: 'AMOLED Display, Blood Oxygen & Heart Rate Monitor',
    category: 'Watches',
    price: 65000,
    originalPrice: 120000,
    discountPercent: 46,
    soldCount: '4.5K sold',
    badgeText: 'Choice',
    voucherText: 'TSh 10,000 off',
    rating: 4.9,
    reviewsCount: 512,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['41mm', '45mm', '49mm'],
    colors: [
      { name: 'Safety Orange', value: '#FF5500' },
      { name: 'Midnight', value: '#1E293B' },
      { name: 'Starlight', value: '#E2E8F0' },
    ],
    description:
      'Precision dual-frequency GPS, extreme battery endurance, and customizable action button wrapped in an ultra-durable aerospace titanium case.',
    isPopular: true,
    isFavorite: true,
  },
  {
    id: 'prod-shoes',
    name: 'Air Max Plus Comfort High Performance Runner',
    subtitle: 'Tuned Air Cushioning Breathable Mesh Sneakers',
    category: 'Shoes',
    price: 45000,
    originalPrice: 90000,
    discountPercent: 50,
    soldCount: '2.8K sold',
    badgeText: 'SuperDeal',
    voucherText: 'Sale -50%',
    rating: 4.8,
    reviewsCount: 320,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
    colors: [
      { name: 'Fire Red', value: '#DC2626' },
      { name: 'Royal Blue', value: '#2563EB' },
      { name: 'Triple Black', value: '#111827' },
    ],
    description:
      'Engineered with lightweight mesh and tuned air cushioning. Delivers maximum bounce, breathable comfort, and unmistakable street style.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-led',
    name: 'WS2812B RGB Smart LED Strip Light 5M Bluetooth',
    subtitle: 'App & Remote Control Music Sync Ambient Lighting',
    category: 'Gadgets',
    price: 8500,
    originalPrice: 19000,
    discountPercent: 55,
    soldCount: '18K+ sold',
    badgeText: 'Choice',
    voucherText: 'One-time offer',
    rating: 4.7,
    reviewsCount: 940,
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['5 Meters', '10 Meters'],
    colors: [
      { name: 'Multicolor RGB', value: '#8B5CF6' },
      { name: 'Warm White', value: '#F59E0B' },
    ],
    description:
      'Addressable smart LED light strip with 16 million colors, built-in microphone for dynamic music synchronization, and USB powered plug-and-play installation.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-jacket',
    name: 'Classic Vintage Heavyweight Washed Denim Jacket',
    subtitle: 'Copper Hardware Streetwear Casual Outerwear',
    category: 'Fashion',
    price: 55000,
    originalPrice: 110000,
    discountPercent: 50,
    soldCount: '890 sold',
    badgeText: 'Avex Deal',
    voucherText: 'Sale -50%',
    rating: 4.7,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Vintage Blue', value: '#3B82F6' },
      { name: 'Black Wash', value: '#374151' },
    ],
    description:
      'Heavyweight 100% cotton denim with copper buttons and distressed vintage detailing.',
    isPopular: true,
    isFavorite: false,
  },
];
