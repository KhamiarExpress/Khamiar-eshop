export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  originalPrice?: number;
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

export const PROMO_BANNER = {
  headline: 'Enjoy up to\n40% off in our\nspecial sale!',
  buttonText: 'Shop Now',
  image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
  tag: 'Special Offer',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-1',
    name: 'Swimsuits',
    startingPrice: 'From 170.9',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-2',
    name: 'Dresses',
    startingPrice: 'From 19.99',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-3',
    name: 'Jackets',
    startingPrice: 'From 49.90',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-4',
    name: 'Shoes',
    startingPrice: 'From 59.00',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-5',
    name: 'Watches',
    startingPrice: 'From 89.00',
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
    id: 'prod-1',
    name: 'Faux Long Jacket',
    subtitle: 'Classic Winter Jacket',
    category: 'Jackets',
    price: 499.00,
    originalPrice: 650.00,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Burgundy', value: '#5B1E29' },
      { name: 'Amber', value: '#C8681A' },
      { name: 'Royal Blue', value: '#2A52BE' },
    ],
    description:
      'When users select an item, they are taken to a sleek cart interface where they can review their chosen products, view detailed descriptions, and check size, color and fabric specifications before checkout.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-2',
    name: 'Air Max Plus Comfort',
    subtitle: 'High Performance Runner',
    category: 'Shoes',
    price: 189.00,
    originalPrice: 220.00,
    rating: 4.8,
    reviewsCount: 320,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
    colors: [
      { name: 'Red/White', value: '#DC2626' },
      { name: 'Blue Racer', value: '#2563EB' },
      { name: 'Triple Black', value: '#111827' },
    ],
    description:
      'Engineered with lightweight mesh and tuned air cushioning. Delivers maximum bounce, breathable comfort, and unmistakable street style.',
    isPopular: true,
    isFavorite: false,
  },
  {
    id: 'prod-3',
    name: 'Ultra Watch Titanium',
    subtitle: 'Rugged Adventure Smartwatch',
    category: 'Watches',
    price: 299.00,
    originalPrice: 350.00,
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
    id: 'prod-4',
    name: 'Retro Denim Jacket',
    subtitle: 'Washed Vintage Streetwear',
    category: 'Jackets',
    price: 139.00,
    originalPrice: 175.00,
    rating: 4.7,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['S', 'M', 'L'],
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
