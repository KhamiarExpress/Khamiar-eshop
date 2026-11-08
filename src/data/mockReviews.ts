export interface ProductReview {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  isVerified: boolean;
  variant: string;
  comment: string;
  helpfulCount: number;
  photos?: string[];
  tags?: string[];
}

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Amani Bakari',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '02 Nov 2026',
    isVerified: true,
    variant: 'Size: M • Color: Black',
    comment:
      'The sound quality is crisp and the active noise cancellation exceeded my expectations! Battery lasts easily 7+ hours per charge. Avex delivered within 24 hours to Kinondoni.',
    helpfulCount: 24,
    tags: ['Fast Delivery', 'Great Sound', 'High Quality'],
    photos: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userName: 'Fatma Juma',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '28 Oct 2026',
    isVerified: true,
    variant: 'Size: M • Color: White',
    comment:
      'Original Sony product with genuine packaging. Super comfortable in the ear even after prolonged workout sessions. Highly recommend this store!',
    helpfulCount: 18,
    tags: ['Authentic Product', 'Comfortable Fit'],
  },
  {
    id: 'rev-3',
    productId: 'prod-1',
    userName: 'Kelvin Mushi',
    rating: 4,
    date: '20 Oct 2026',
    isVerified: true,
    variant: 'Size: S • Color: Black',
    comment:
      'Very solid earbuds. The bass is punchy and microphone clarity on phone calls is top notch. Delivery took 2 days instead of 1, but overall very satisfied.',
    helpfulCount: 9,
    tags: ['Value for Money', 'Punchy Bass'],
  },
  {
    id: 'rev-4',
    productId: 'prod-2',
    userName: 'Neema Mwangi',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '04 Nov 2026',
    isVerified: true,
    variant: 'Size: L • Color: Olive',
    comment:
      'Fabric feels premium and breathable. Stitching is immaculate. Exactly matches the pictures shown in the Avex app.',
    helpfulCount: 15,
    tags: ['True to Size', 'Premium Fabric'],
    photos: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'rev-5',
    productId: 'prod-3',
    userName: 'David Malecela',
    rating: 5,
    date: '01 Nov 2026',
    isVerified: true,
    variant: 'Size: 42 • Color: White/Orange',
    comment:
      'Super lightweight running shoes! Cushioning protects my knees during marathon training. The Avex VIP express shipping was free and arrived the next morning.',
    helpfulCount: 31,
    tags: ['Lightweight', 'Great Cushioning', 'Fast Delivery'],
  },
];

let inMemoryReviews: ProductReview[] = [...INITIAL_REVIEWS];

export function getProductReviews(productId: string): ProductReview[] {
  const specific = inMemoryReviews.filter((r) => r.productId === productId);
  if (specific.length > 0) return specific;

  // Fallback demo reviews tailored for any product
  return [
    {
      id: `rev-gen-1-${productId}`,
      productId,
      userName: 'Grace Minja',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: '03 Nov 2026',
      isVerified: true,
      variant: 'Standard Edition',
      comment:
        'Outstanding quality! Product arrived well-packaged in immaculate condition. Absolutely exceeded expectations for the price.',
      helpfulCount: 14,
      tags: ['High Quality', 'Fast Shipping'],
      photos: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: `rev-gen-2-${productId}`,
      productId,
      userName: 'Rashid K.',
      rating: 4,
      date: '25 Oct 2026',
      isVerified: true,
      variant: 'Standard Edition',
      comment:
        'Great value for money. Build materials feel sturdy and reliable. Would definitely purchase again from Avex.',
      helpfulCount: 7,
      tags: ['Value for Money'],
    },
  ];
}

export function addProductReview(review: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>): ProductReview {
  const newRev: ProductReview = {
    ...review,
    id: `rev-${Date.now()}`,
    date: 'Today',
    helpfulCount: 0,
  };
  inMemoryReviews = [newRev, ...inMemoryReviews];
  return newRev;
}
