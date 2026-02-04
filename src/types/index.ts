// ============================================================================
// Asset Types - Universal Physical Rental Marketplace
// ============================================================================

export const AssetType = {
  HOTEL: 'HOTEL',
  HOME: 'HOME',
  COWORKING: 'COWORKING',
  SHOP: 'SHOP',
  EVENT_VENUE: 'EVENT_VENUE',
  WAREHOUSE: 'WAREHOUSE',
  PARKING: 'PARKING',
  BILLBOARD: 'BILLBOARD',
  LAND: 'LAND',
  STUDIO: 'STUDIO',
} as const;

export type AssetTypeValue = typeof AssetType[keyof typeof AssetType];

export type PriceUnit = 'hour' | 'day' | 'week' | 'month';

export interface Location {
  city: string;
  area: string;
  address?: string;
  lat: number;
  lng: number;
}

export interface Price {
  amount: number;
  unit: PriceUnit;
  currency: string;
}

export interface Availability {
  from: string; // ISO date
  to: string; // ISO date
  instantBook: boolean;
}

export interface Owner {
  id: string;
  name: string;
  avatar?: string;
  verified: boolean;
  responseTime: string; // e.g., "within 1 hour"
  rating?: number;
  reviewCount?: number;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  content: string;
  helpful: number;
}

export interface Asset {
  id: string;
  type: AssetTypeValue;
  title: string;
  description: string;
  location: Location;
  images: string[];
  price: Price;
  rating: number;
  reviewsCount: number;
  availability: Availability;
  highlights: string[];
  specs: Record<string, string | number | boolean>;
  rules: string[];
  owner: Owner;
  tags: string[];
  featured?: boolean;
  createdAt: string;
}

// ============================================================================
// Category Configuration
// ============================================================================

export type FilterType = 'select' | 'range' | 'boolean' | 'multiselect' | 'date';

export interface FilterSchema {
  key: string;
  label: string;
  type: FilterType;
  options?: string[] | number[];
  min?: number;
  max?: number;
  unit?: string;
}

export interface SpecField {
  key: string;
  label: string;
  format?: 'text' | 'number' | 'boolean' | 'dimension' | 'area' | 'distance';
  unit?: string;
}

export interface SpecSection {
  title: string;
  fields: SpecField[];
}

export interface CategoryConfig {
  type: AssetTypeValue;
  label: string;
  labelPlural: string;
  icon: string; // Lucide icon name
  description: string;
  searchPlaceholder: string;
  unitOptions: PriceUnit[];
  cardSpecFields: string[]; // keys to show on card
  detailSpecSections: SpecSection[];
  filterSchema: FilterSchema[];
  instantBookDefault: boolean;
  requiresEnquiry: boolean; // for commercial assets like billboards, land
  useCases: string[];
}

// ============================================================================
// UI Types
// ============================================================================

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ViewMode = 'grid' | 'list' | 'map';

export interface SearchFilters {
  query?: string;
  location?: string;
  lat?: number;
  lng?: number;
  types?: AssetTypeValue[];
  priceMin?: number;
  priceMax?: number;
  priceUnit?: PriceUnit;
  dateFrom?: string;
  dateTo?: string;
  instantBook?: boolean;
  customFilters?: Record<string, unknown>;
}

export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
export type EnquiryStatus = 'open' | 'negotiating' | 'accepted' | 'declined' | 'expired';

export interface Booking {
  id: string;
  assetId: string;
  asset: Asset;
  userId: string;
  status: BookingStatus;
  startDate: string;
  endDate: string;
  duration: number;
  durationUnit: PriceUnit;
  totalPrice: number;
  createdAt: string;
}

export interface Enquiry {
  id: string;
  assetId: string;
  asset: Asset;
  userId: string;
  status: EnquiryStatus;
  proposedPrice?: number;
  message: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  messages: EnquiryMessage[];
}

export interface EnquiryMessage {
  id: string;
  senderId: string;
  senderType: 'user' | 'owner';
  content: string;
  timestamp: string;
  attachment?: string;
}

export interface SavedAsset {
  id: string;
  asset: Asset;
  savedAt: string;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  verified: boolean;
  verificationStatus: {
    email: boolean;
    phone: boolean;
    identity: boolean;
  };
  preferences: {
    currency: string;
    language: string;
    theme: 'light' | 'dark' | 'system';
  };
}

// ============================================================================
// API Response Types
// ============================================================================

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  hasMore: boolean;
}

export interface SearchResult extends Asset {
  distance?: number; // in km
  matchScore?: number;
}
