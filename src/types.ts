export type ProductCategory =
  | 'Desi Organic Seeds'
  | 'Organic Fertilizers'
  | 'Bio-Pesticides'
  | 'Traps & Lures'
  | 'Wild Forest Honey'
  | 'Whole Spices'
  | 'Stone Ground'
  | 'Traditional Oils';

export type CategoryFilter = 'All Products' | ProductCategory;

export type CropKey =
  | 'all'
  | 'grapes'
  | 'onion'
  | 'tomato'
  | 'cotton'
  | 'soybean'
  | 'sugarcane'
  | 'pomegranate';

export type ProblemKey =
  | 'all'
  | 'insects'
  | 'disease'
  | 'yellowing'
  | 'stunted'
  | 'fruitdrop';

export type DistrictKey =
  | 'nashik'
  | 'pune'
  | 'satara'
  | 'kolhapur'
  | 'solapur'
  | 'ahilyanagar'
  | 'jalgaon'
  | 'nagpur';

export type StoreSegment = 'all' | 'farmer' | 'kitchen';

export type PriceRangeKey = 'all' | 'under-250' | '250-500' | '500-1000' | 'over-1000';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'newest';

export type NavSection =
  | 'home'
  | 'shop'
  | 'orders'
  | 'story'
  | 'purity'
  | 'profile'
  | 'privacy'
  | 'contact';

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

export interface PackOption {
  label: string;
  price: number;
  mrp: number;
  unitsPerAcre: number;
}

export interface DosageGuide {
  waterMixKey: string;
  whenToSprayKey: string;
  repeatDays: number;
  day0Key: string;
  day7Key: string;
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
  farmerUsersCount: number;
  inStock: boolean;
  isFeatured: boolean;
  isTodayOffer?: boolean;
  harvestDate: string;
  originRegion: string;
  elevation: string;
  image: string;
  imagePosition?: string;
  description: string;
  tastingNotes: string[];
  crops: Exclude<CropKey, 'all'>[];
  problems: Exclude<ProblemKey, 'all'>[];
  searchKeywords: string;
  packOptions: PackOption[];
  dosageGuide?: DosageGuide;
  labReport?: LabReport;
  vessel3D: Vessel3DSpec;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedPackLabel?: string;
  unitPrice?: number;
  unitMrp?: number;
}

export interface SavedOrderItem {
  productId: string;
  name: string;
  packLabel: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  village: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'COD' | 'UPI';
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
  estimatedDispatch: string;
  items: SavedOrderItem[];
}

export interface AgriExpertLead {
  leadId: string;
  createdAt: string;
  farmerName: string;
  phone: string;
  village: string;
  district: string;
  crop: string;
  query: string;
  productId?: string;
  productName?: string;
}
