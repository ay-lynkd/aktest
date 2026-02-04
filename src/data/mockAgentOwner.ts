import type { ActivityItem } from '../components/ui/ActivityFeed';
import type { WalletSummary } from '../components/ui/WalletCard';
import type { StatusType } from '../components/ui/StatusBadge';

// ============================================================================
// Types
// ============================================================================

export interface Owner {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  status: 'invited' | 'pending' | 'approved' | 'rejected';
  companyName?: string;
  joinedAt?: string;
  invitedAt: string;
  listingsCount: number;
  totalBookings: number;
}

export interface AgentListing {
  id: string;
  title: string;
  type: string;
  location: string;
  price: { amount: number; unit: string };
  ownerId: string;
  ownerName: string;
  createdByAgentId?: string;
  status: StatusType;
  createdAt: string;
  submittedAt?: string;
  approvedAt?: string;
  images: string[];
  changeRequests?: string[];
}

export interface Contract {
  id: string;
  title: string;
  type: 'listing_agreement' | 'booking_contract' | 'commission_agreement';
  status: StatusType;
  ownerId?: string;
  ownerName?: string;
  listingId?: string;
  listingTitle?: string;
  createdAt: string;
  sentAt?: string;
  signedAt?: string;
  documents: { name: string; url: string; size: string }[];
}

export interface CommissionItem {
  id: string;
  bookingId: string;
  listingTitle: string;
  ownerName: string;
  grossAmount: number;
  platformFee: number;
  ownerPayout: number;
  commissionRate: number;
  commissionAmount: number;
  netAmount: number;
  status: StatusType;
  createdAt: string;
  paidAt?: string;
}

export interface WalletTransaction {
  id: string;
  type: 'commission' | 'withdrawal' | 'refund' | 'adjustment';
  amount: number;
  description: string;
  status: StatusType;
  createdAt: string;
  metadata?: Record<string, string>;
}

export interface OwnerApproval {
  id: string;
  type: 'agent_connection' | 'listing_submission';
  status: StatusType;
  agentId?: string;
  agentName?: string;
  ownerId?: string;
  ownerName?: string;
  listingId?: string;
  listingTitle?: string;
  requestedAt: string;
  reviewedAt?: string;
  notes?: string;
  changeRequests?: string[];
}

// ============================================================================
// Mock Owners
// ============================================================================

export const mockOwners: Owner[] = [
  {
    id: 'owner_001',
    name: 'Sarah Johnson',
    email: 'sarah.j@propertyowners.com',
    phone: '+1 (415) 555-0123',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=d97706&color=fff',
    status: 'approved',
    companyName: 'Johnson Properties LLC',
    joinedAt: '2024-01-15T10:30:00Z',
    invitedAt: '2024-01-10T09:00:00Z',
    listingsCount: 3,
    totalBookings: 12,
  },
  {
    id: 'owner_002',
    name: 'Michael Chen',
    email: 'mchen@chenholdings.com',
    phone: '+1 (510) 555-0456',
    avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=059669&color=fff',
    status: 'approved',
    companyName: 'Chen Holdings',
    joinedAt: '2024-02-01T14:20:00Z',
    invitedAt: '2024-01-25T11:00:00Z',
    listingsCount: 5,
    totalBookings: 28,
  },
  {
    id: 'owner_003',
    name: 'Emily Rodriguez',
    email: 'emily.r@rodriguezrealty.com',
    status: 'pending',
    invitedAt: '2024-03-05T16:45:00Z',
    listingsCount: 0,
    totalBookings: 0,
  },
  {
    id: 'owner_004',
    name: 'David Park',
    email: 'david@parkspaces.com',
    phone: '+1 (628) 555-0789',
    status: 'invited',
    invitedAt: '2024-03-20T10:00:00Z',
    listingsCount: 0,
    totalBookings: 0,
  },
];

// ============================================================================
// Mock Agent Listings
// ============================================================================

export const mockAgentListings: AgentListing[] = [
  {
    id: 'alist_001',
    title: 'Modern Office Space Downtown',
    type: 'COWORKING',
    location: 'San Francisco, CA',
    price: { amount: 3500, unit: 'month' },
    ownerId: 'owner_001',
    ownerName: 'Sarah Johnson',
    status: 'live',
    createdAt: '2024-02-01T10:00:00Z',
    submittedAt: '2024-02-05T14:30:00Z',
    approvedAt: '2024-02-06T09:00:00Z',
    images: ['https://images.unsplash.com/photo-1497366216548-495b6b4f3182?w=400'],
  },
  {
    id: 'alist_002',
    title: 'Industrial Warehouse Space',
    type: 'WAREHOUSE',
    location: 'Oakland, CA',
    price: { amount: 5500, unit: 'month' },
    ownerId: 'owner_002',
    ownerName: 'Michael Chen',
    status: 'submitted',
    createdAt: '2024-03-10T11:00:00Z',
    submittedAt: '2024-03-15T16:00:00Z',
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400'],
  },
  {
    id: 'alist_003',
    title: 'Retail Storefront - Prime Location',
    type: 'SHOP',
    location: 'Berkeley, CA',
    price: { amount: 4200, unit: 'month' },
    ownerId: 'owner_001',
    ownerName: 'Sarah Johnson',
    status: 'draft',
    createdAt: '2024-03-18T09:30:00Z',
    images: ['https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400'],
  },
  {
    id: 'alist_004',
    title: 'Event Venue with City Views',
    type: 'EVENT_VENUE',
    location: 'San Francisco, CA',
    price: { amount: 800, unit: 'day' },
    ownerId: 'owner_002',
    ownerName: 'Michael Chen',
    status: 'approved',
    createdAt: '2024-03-01T13:00:00Z',
    submittedAt: '2024-03-05T10:00:00Z',
    approvedAt: '2024-03-07T11:30:00Z',
    images: ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400'],
    changeRequests: ['Please add more photos of the outdoor terrace'],
  },
];

// ============================================================================
// Mock Contracts
// ============================================================================

export const mockContracts: Contract[] = [
  {
    id: 'cont_001',
    title: 'Listing Agreement - Office Space',
    type: 'listing_agreement',
    status: 'signed',
    ownerId: 'owner_001',
    ownerName: 'Sarah Johnson',
    listingId: 'alist_001',
    listingTitle: 'Modern Office Space Downtown',
    createdAt: '2024-02-01T10:00:00Z',
    sentAt: '2024-02-01T14:00:00Z',
    signedAt: '2024-02-02T09:30:00Z',
    documents: [
      { name: 'Listing_Agreement_Office.pdf', url: '#', size: '1.2 MB' },
      { name: 'Property_Disclosure.pdf', url: '#', size: '845 KB' },
    ],
  },
  {
    id: 'cont_002',
    title: 'Listing Agreement - Warehouse',
    type: 'listing_agreement',
    status: 'pending',
    ownerId: 'owner_002',
    ownerName: 'Michael Chen',
    listingId: 'alist_002',
    listingTitle: 'Industrial Warehouse Space',
    createdAt: '2024-03-10T11:00:00Z',
    sentAt: '2024-03-10T16:00:00Z',
    documents: [
      { name: 'Listing_Agreement_Warehouse.pdf', url: '#', size: '1.5 MB' },
    ],
  },
  {
    id: 'cont_003',
    title: 'Commission Agreement - Chen Holdings',
    type: 'commission_agreement',
    status: 'signed',
    ownerId: 'owner_002',
    ownerName: 'Michael Chen',
    createdAt: '2024-02-01T09:00:00Z',
    sentAt: '2024-02-01T12:00:00Z',
    signedAt: '2024-02-01T15:30:00Z',
    documents: [
      { name: 'Commission_Agreement_Chen.pdf', url: '#', size: '980 KB' },
    ],
  },
];

// ============================================================================
// Mock Commission Items
// ============================================================================

export const mockCommissionItems: CommissionItem[] = [
  {
    id: 'comm_001',
    bookingId: 'book_001',
    listingTitle: 'Modern Office Space Downtown',
    ownerName: 'Sarah Johnson',
    grossAmount: 3500,
    platformFee: 175,
    ownerPayout: 2975,
    commissionRate: 10,
    commissionAmount: 350,
    netAmount: 315,
    status: 'paid',
    createdAt: '2024-02-15T10:00:00Z',
    paidAt: '2024-02-20T14:00:00Z',
  },
  {
    id: 'comm_002',
    bookingId: 'book_002',
    listingTitle: 'Industrial Warehouse Space',
    ownerName: 'Michael Chen',
    grossAmount: 5500,
    platformFee: 275,
    ownerPayout: 4675,
    commissionRate: 10,
    commissionAmount: 550,
    netAmount: 495,
    status: 'pending',
    createdAt: '2024-03-20T16:00:00Z',
  },
  {
    id: 'comm_003',
    bookingId: 'book_003',
    listingTitle: 'Modern Office Space Downtown',
    ownerName: 'Sarah Johnson',
    grossAmount: 3500,
    platformFee: 175,
    ownerPayout: 2975,
    commissionRate: 10,
    commissionAmount: 350,
    netAmount: 315,
    status: 'pending',
    createdAt: '2024-03-25T11:00:00Z',
  },
];

// ============================================================================
// Mock Wallet
// ============================================================================

export const mockAgentWallet: WalletSummary = {
  balance: 2845.00,
  currency: 'INR',
  pendingAmount: 845.00,
  totalEarned: 15250.00,
  totalWithdrawn: 12405.00,
  thisMonthChange: 12.5,
};

export const mockOwnerWallet: WalletSummary = {
  balance: 8950.00,
  currency: 'INR',
  pendingAmount: 7650.00,
  totalEarned: 84500.00,
  totalWithdrawn: 75550.00,
  thisMonthChange: 8.3,
};

// ============================================================================
// Mock Wallet Transactions
// ============================================================================

export const mockAgentTransactions: WalletTransaction[] = [
  {
    id: 'tx_001',
    type: 'commission',
    amount: 315.00,
    description: 'Commission - Office Space booking',
    status: 'paid',
    createdAt: '2024-03-20T14:00:00Z',
    metadata: { bookingId: 'book_001', listing: 'Modern Office Space Downtown' },
  },
  {
    id: 'tx_002',
    type: 'commission',
    amount: 495.00,
    description: 'Commission - Warehouse booking',
    status: 'pending',
    createdAt: '2024-03-18T10:30:00Z',
    metadata: { bookingId: 'book_002', listing: 'Industrial Warehouse Space' },
  },
  {
    id: 'tx_003',
    type: 'withdrawal',
    amount: -2000.00,
    description: 'Withdrawal to Chase ****4532',
    status: 'completed',
    createdAt: '2024-03-15T09:00:00Z',
  },
  {
    id: 'tx_004',
    type: 'commission',
    amount: 315.00,
    description: 'Commission - Office Space booking',
    status: 'paid',
    createdAt: '2024-03-01T16:00:00Z',
  },
  {
    id: 'tx_005',
    type: 'withdrawal',
    amount: -1500.00,
    description: 'Withdrawal to Chase ****4532',
    status: 'completed',
    createdAt: '2024-02-28T11:00:00Z',
  },
];

export const mockOwnerTransactions: WalletTransaction[] = [
  {
    id: 'tx_001',
    type: 'commission',
    amount: 2975.00,
    description: 'Payout - Office Space booking',
    status: 'paid',
    createdAt: '2024-03-20T14:00:00Z',
  },
  {
    id: 'tx_002',
    type: 'commission',
    amount: 4675.00,
    description: 'Payout - Warehouse booking',
    status: 'pending',
    createdAt: '2024-03-18T10:30:00Z',
  },
  {
    id: 'tx_003',
    type: 'withdrawal',
    amount: -5000.00,
    description: 'Withdrawal to Bank ****4532',
    status: 'completed',
    createdAt: '2024-03-10T09:00:00Z',
  },
];

// ============================================================================
// Mock Activity Feed
// ============================================================================

export const mockAgentActivities: ActivityItem[] = [
  {
    id: 'act_001',
    type: 'listing_submitted',
    title: 'Listing submitted for approval',
    description: 'Industrial Warehouse Space submitted to Michael Chen',
    timestamp: '2 hours ago',
    actor: { name: 'You' },
  },
  {
    id: 'act_002',
    type: 'owner_invited',
    title: 'Owner invited',
    description: 'David Park invited via email',
    timestamp: '1 day ago',
    actor: { name: 'You' },
  },
  {
    id: 'act_003',
    type: 'listing_approved',
    title: 'Listing approved',
    description: 'Modern Office Space Downtown is now live',
    timestamp: '2 days ago',
    actor: { name: 'Sarah Johnson' },
  },
  {
    id: 'act_004',
    type: 'commission_paid',
    title: 'Commission received',
    description: '$315 from Office Space booking',
    timestamp: '3 days ago',
  },
  {
    id: 'act_005',
    type: 'owner_connected',
    title: 'Owner connected',
    description: 'Michael Chen accepted your invitation',
    timestamp: '1 week ago',
    actor: { name: 'Michael Chen' },
  },
];

export const mockOwnerActivities: ActivityItem[] = [
  {
    id: 'act_001',
    type: 'listing_submitted',
    title: 'Listing submission received',
    description: 'Event Venue with City Views requires your review',
    timestamp: '3 hours ago',
    actor: { name: 'Your Agent' },
  },
  {
    id: 'act_002',
    type: 'booking_created',
    title: 'New booking received',
    description: 'Office Space booked for April 1-30',
    timestamp: '1 day ago',
  },
  {
    id: 'act_003',
    type: 'payment_received',
    title: 'Payment received',
    description: '$2,975 from Office Space booking',
    timestamp: '2 days ago',
  },
  {
    id: 'act_004',
    type: 'changes_requested',
    title: 'Changes requested',
    description: 'You requested more photos for Event Venue',
    timestamp: '3 days ago',
    actor: { name: 'You' },
  },
  {
    id: 'act_005',
    type: 'contract_signed',
    title: 'Contract signed',
    description: 'Listing Agreement - Office Space',
    timestamp: '1 week ago',
    actor: { name: 'You' },
  },
];

// ============================================================================
// Mock Owner Approvals
// ============================================================================

export const mockOwnerApprovals: OwnerApproval[] = [
  {
    id: 'appr_001',
    type: 'listing_submission',
    status: 'pending',
    agentId: 'agent_001',
    agentName: 'Your Agent',
    ownerId: 'owner_001',
    listingId: 'alist_004',
    listingTitle: 'Event Venue with City Views',
    requestedAt: '2024-03-15T10:00:00Z',
  },
  {
    id: 'appr_002',
    type: 'agent_connection',
    status: 'approved',
    agentId: 'agent_001',
    agentName: 'BookAnySpace Agent',
    ownerId: 'owner_001',
    requestedAt: '2024-01-10T09:00:00Z',
    reviewedAt: '2024-01-15T10:30:00Z',
    notes: 'Approved for full representation',
  },
];

// ============================================================================
// Helper Functions
// ============================================================================

export const formatCurrency = (amount: number, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Exchange rate for reference: 1 USD ≈ 83 INR

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

export const formatRelativeTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  return formatDate(dateString);
};
