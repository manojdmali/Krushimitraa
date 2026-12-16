export type ProductCategory =
  | 'Whole Spices'
  | 'Stone Ground'
  | 'Wild Forest Honey'
  | 'Traditional Oils'
  | 'Desi Organic Seeds'
  | 'Organic Fertilizers'
  | 'Bio-Pesticides';

export type CategoryFilter = 'All Products' | ProductCategory;

export type StoreSegment = 'all' | 'kitchen' | 'farmer';

export type PriceRangeKey = 'all' | 'under-250' | '250-500' | '500-1000' | 'over-1000';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'newest';

export type NavSection = 'home' | 'shop' | 'story' | 'purity' | 'profile' | 'privacy' | 'contact';

export type VesselType = 'honey_jar' | 'oil_bottle' | 'spice_jar' | 'stone_crock';

export interface Vessel3DSpec {
  vesselType: VesselType;
  contentColor: string;
  secondaryColor: string;
  glassTint: string;
  capStyle: 'linen_wax' | 'brass' | 'cork';
  labelAccent: string;
  particleColor: string;
  scale?: number;
}

export interface LabReport {
  batchCode: string;
  labName: string;
  testedDate: string;
  method: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  purityScore: string;
  adulterationResult: string;
  heavyMetals: string;
  pesticides: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  microHeader: string;
  originTag: string;
  weight: string;
  price: number;
  mrp: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured: boolean;
  harvestDate: string;
  originRegion: string;
  elevation: string;
  image: string;
  imagePosition?: string;
  description: string;
  tastingNotes: string[];
  labReport: LabReport;
  vessel3D: Vessel3DSpec;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderConfirmation {
  orderId: string;
  customerName: string;
  phone: string;
  city: string;
  paymentMethod: 'UPI' | 'COD';
  total: number;
  itemCount: number;
  estimatedDispatch: string;
}
