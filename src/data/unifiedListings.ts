/**
 * UNIFIED LISTING DATA MODEL
 * 
 * This file unifies mockAssets (renter view) and mockAgentOwner listings
 * into a single source of truth with role-based views.
 */

import type { Asset, AssetTypeValue } from '../types';
import type { Owner, AgentListing } from './mockAgentOwner';
import { AssetType } from '../types';

// Re-export types for backward compatibility
export type { Owner, AgentListing };
export type { Asset, AssetTypeValue };

// ============================================================================
// UNIFIED LISTING INTERFACE
// ============================================================================

export interface UnifiedListing extends Asset {
  // Owner/Agent management fields
  ownerId: string;
  agentId?: string;
  managementStatus: 'draft' | 'pending_approval' | 'live' | 'paused' | 'archived';
  
  // Approval workflow
  submittedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  changeRequests?: string[];
  
  // Agent-specific
  commissionRate?: number;
  commissionAmount?: number;
  
  // Audit
  updatedAt: string;
  updatedBy?: string;
}

// ============================================================================
// MOCK OWNERS (keep existing)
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
// GENERATE UNIFIED LISTINGS
// ============================================================================

const cities = [
  { city: 'New York', area: 'Manhattan', lat: 40.7128, lng: -74.0060 },
  { city: 'Los Angeles', area: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { city: 'Chicago', area: 'Loop', lat: 41.8781, lng: -87.6298 },
  { city: 'San Francisco', area: 'SoMa', lat: 37.7749, lng: -122.4194 },
  { city: 'Miami', area: 'Wynwood', lat: 25.7617, lng: -80.1918 },
  { city: 'Austin', area: 'East Austin', lat: 30.2672, lng: -97.7431 },
  { city: 'Seattle', area: 'Capitol Hill', lat: 47.6062, lng: -122.3321 },
  { city: 'Denver', area: 'RiNo', lat: 39.7392, lng: -104.9903 },
  { city: 'Boston', area: 'Seaport', lat: 42.3601, lng: -71.0589 },
  { city: 'Atlanta', area: 'Midtown', lat: 33.7490, lng: -84.3880 },
];

const ownerNames = ['Alex Chen', 'Jordan Smith', 'Morgan Lee', 'Casey Brown', 'Riley Johnson', 'Taylor Wilson', 'Quinn Martinez', 'Avery Davis'];

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomBool = () => Math.random() > 0.5;

const generateOwner = (index: number) => ({
  id: `owner_gen_${index}`,
  name: ownerNames[index % ownerNames.length],
  verified: randomBool(),
  responseTime: random(['Within 1 hour', 'Within 3 hours', 'Within 12 hours', 'Within 24 hours']),
  rating: randomInt(4, 5) + Math.random(),
  reviewCount: randomInt(10, 500),
});

function random<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Generate 40 unified listings
export const unifiedListings: UnifiedListing[] = [
  // Hotels (5)
  ...Array.from({ length: 5 }, (_, i): UnifiedListing => {
    const loc = cities[i % cities.length];
    const owner = mockOwners[i % mockOwners.length];
    return {
      id: `HTL_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.HOTEL,
      title: `${['Grand', 'Urban', 'Metropolitan', 'Boutique', 'Executive'][i]} ${loc.city} Hotel`,
      description: `Premium hotel in the heart of ${loc.area}. Features modern amenities, exceptional service, and convenient access to business districts and attractions.`,
      location: { ...loc, address: `${100 + i} Main Street` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/hotel${i}${j}/800/600`),
      price: { amount: [12450, 16600, 14940, 20750, 24900][i], unit: 'day', currency: 'INR' },
      rating: 4 + Math.random(),
      reviewsCount: randomInt(50, 2000),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: true },
      highlights: ['Concierge service', 'Fitness center', 'Business center', 'Room service'],
      specs: {
        stars: [4, 4, 5, 5, 5][i],
        rooms: randomInt(50, 300),
        floors: randomInt(3, 20),
        wifi: true,
        pool: randomBool(),
        gym: true,
        spa: randomBool(),
        restaurant: true,
        parking: randomBool(),
        breakfast: randomBool(),
        concierge: true,
      },
      rules: ['No smoking', 'Check-in 3PM', 'Check-out 11AM', 'No pets in public areas'],
      owner: generateOwner(i),
      tags: ['Business', 'Luxury', 'Central'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      agentId: i < 3 ? 'agent_001' : undefined,
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      approvedBy: 'agent_001',
      commissionRate: 10,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Homes (6)
  ...Array.from({ length: 6 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 2) % cities.length];
    const owner = mockOwners[(i + 1) % mockOwners.length];
    return {
      id: `HOM_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.HOME,
      title: `${['Modern', 'Cozy', 'Spacious', 'Designer', 'Charming', 'Luxury'][i]} ${['Loft', 'Apartment', 'House', 'Condo', 'Townhouse', 'Villa'][i % 6]}`,
      description: `Beautiful property in ${loc.area}. Perfect for extended stays with full amenities and comfortable living spaces.`,
      location: { ...loc, address: `${200 + i} Residential Ave` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/home${i}${j}/800/600`),
      price: { amount: [6640, 9960, 7885, 14940, 6225, 20750][i], unit: random(['day', 'week']), currency: 'INR' },
      rating: 4.2 + Math.random() * 0.8,
      reviewsCount: randomInt(20, 800),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: randomBool() },
      highlights: ['Fully equipped kitchen', 'High-speed WiFi', 'Workspace', 'Washer/Dryer'],
      specs: {
        propertyType: ['Apartment', 'House', 'Condo', 'Loft'][i % 4],
        bedrooms: randomInt(1, 4),
        bathrooms: randomInt(1, 3),
        guests: randomInt(2, 8),
        size: randomInt(500, 2500),
        kitchen: true,
        wifi: true,
        ac: randomBool(),
        heating: true,
        washer: randomBool(),
        dryer: randomBool(),
        parking: randomBool(),
        garden: randomBool(),
      },
      rules: ['No parties', 'No smoking', 'Quiet hours 10PM-8AM', 'Pets allowed with approval'],
      owner: generateOwner(i + 10),
      tags: ['Family', 'Work-friendly', 'Pet-friendly'].slice(0, randomInt(1, 3)),
      featured: i < 3,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      agentId: i < 2 ? 'agent_001' : undefined,
      managementStatus: i === 5 ? 'pending_approval' : 'live',
      submittedAt: i === 5 ? new Date().toISOString() : new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: i === 5 ? undefined : new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: i < 2 ? 12 : undefined,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Coworking (5)
  ...Array.from({ length: 5 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 4) % cities.length];
    const owner = mockOwners[(i + 2) % mockOwners.length];
    return {
      id: `CWK_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.COWORKING,
      title: `${['Innovate', 'Create', 'Launch', 'Build', 'Design'][i]} Hub ${loc.area}`,
      description: `Modern coworking space in ${loc.city} with flexible desk options, private offices, and meeting rooms.`,
      location: { ...loc, address: `${300 + i} Innovation Blvd` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/cw${i}${j}/800/600`),
      price: { amount: [2075, 2905, 2490, 3735, 33200][i], unit: ['day', 'day', 'day', 'day', 'month'][i] as 'day' | 'month', currency: 'INR' },
      rating: 4.3 + Math.random() * 0.7,
      reviewsCount: randomInt(30, 600),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: true },
      highlights: ['High-speed fiber', 'Free coffee', 'Meeting rooms', '24/7 access'],
      specs: {
        desks: randomInt(20, 150),
        privateOffices: randomInt(2, 15),
        meetingRooms: randomInt(2, 8),
        phoneBooths: randomInt(2, 6),
        size: randomInt(2000, 15000),
        wifi: true,
        coffee: true,
        printing: true,
        lockers: randomBool(),
        kitchen: true,
        events: randomBool(),
        '24_7': randomBool(),
        mailHandling: randomBool(),
      },
      rules: ['Clean desk policy', 'No loud calls in open area', 'Meeting rooms bookable 24h ahead', 'Guests must be signed in'],
      owner: generateOwner(i + 20),
      tags: ['Startups', 'Freelancers', 'Teams'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      agentId: 'agent_001',
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: 10,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Warehouses (4)
  ...Array.from({ length: 4 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 6) % cities.length];
    const owner = mockOwners[0]; // Sarah Johnson
    return {
      id: `WRH_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.WAREHOUSE,
      title: `${['Industrial', 'Logistics', 'Storage', 'Distribution'][i]} Warehouse ${loc.area}`,
      description: `Spacious warehouse facility in ${loc.city} with loading docks and easy highway access.`,
      location: { ...loc, address: `${400 + i} Industrial Way` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/wh${i}${j}/800/600`),
      price: { amount: [166000, 290500, 415000, 664000][i], unit: 'month', currency: 'INR' },
      rating: 4.5 + Math.random() * 0.5,
      reviewsCount: randomInt(5, 100),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: false },
      highlights: ['Loading docks', 'High ceilings', 'Climate control', 'Security system'],
      specs: {
        size: [5000, 10000, 20000, 50000][i],
        ceilingHeight: [20, 24, 30, 35][i],
        loadingDocks: randomInt(1, 8),
        driveInDoors: randomInt(0, 4),
        climateControl: randomBool(),
        securitySystem: true,
        forkliftAvailable: randomBool(),
        officeSpace: randomBool(),
        parkingSpaces: randomInt(10, 100),
      },
      rules: ['Insurance required', 'No hazardous materials without approval', '24h notice for tours', 'Lease minimum 6 months'],
      owner: generateOwner(i + 30),
      tags: ['Industrial', 'Logistics', 'Storage'].slice(0, randomInt(1, 3)),
      featured: i === 0,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: 8,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Event Venues (4)
  ...Array.from({ length: 4 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 1) % cities.length];
    const owner = mockOwners[1]; // Michael Chen
    return {
      id: `VEN_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.EVENT_VENUE,
      title: `${['Grand Ballroom', 'Rooftop', 'Garden', 'Modern'][i]} Venue ${loc.area}`,
      description: `Stunning event venue in ${loc.city} perfect for weddings, corporate events, and celebrations.`,
      location: { ...loc, address: `${500 + i} Event Plaza` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/ven${i}${j}/800/600`),
      price: { amount: [124500, 207500, 290500, 415000][i], unit: 'day', currency: 'INR' },
      rating: 4.6 + Math.random() * 0.4,
      reviewsCount: randomInt(10, 300),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: false },
      highlights: ['Stunning views', 'AV equipment', 'Catering kitchen', 'Bridal suite'],
      specs: {
        capacity: [100, 200, 350, 500][i],
        indoorSpace: randomInt(2000, 10000),
        outdoorSpace: randomBool() ? randomInt(1000, 5000) : 0,
        avEquipment: true,
        cateringKitchen: randomBool(),
        barArea: randomBool(),
        bridalSuite: randomBool(),
        parkingSpaces: randomInt(20, 200),
        wheelchairAccessible: true,
      },
      rules: ['Event insurance required', 'Outside catering allowed', 'Noise curfew 11PM', 'Security deposit required'],
      owner: generateOwner(i + 35),
      tags: ['Weddings', 'Corporate', 'Parties'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      agentId: 'agent_002',
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: 15,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Retail Shops (4)
  ...Array.from({ length: 4 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 3) % cities.length];
    const owner = mockOwners[0];
    return {
      id: `SHP_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.SHOP,
      title: `${['Prime Retail', 'Boutique', 'Corner Store', 'Mall'][i]} Space ${loc.area}`,
      description: `Excellent retail location in ${loc.city} with high foot traffic and visibility.`,
      location: { ...loc, address: `${600 + i} Commerce St` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/shop${i}${j}/800/600`),
      price: { amount: [249000, 415000, 622500, 996000][i], unit: 'month', currency: 'INR' },
      rating: 4.3 + Math.random() * 0.7,
      reviewsCount: randomInt(5, 150),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: false },
      highlights: ['High foot traffic', 'Street visibility', 'Storage room', 'Modern fixtures'],
      specs: {
        size: [800, 1500, 2500, 4000][i],
        streetFrontage: randomInt(15, 50),
        storageRoom: randomBool(),
        basement: randomBool(),
        hvac: true,
        securitySystem: randomBool(),
        displayWindows: randomInt(1, 4),
        parkingSpaces: randomInt(5, 50),
        previousUse: random(['Clothing', 'Restaurant', 'Electronics', 'Services']),
      },
      rules: ['Business license required', 'Signage approval needed', 'Minimum 1 year lease', 'No pop-ups without approval'],
      owner: generateOwner(i + 40),
      tags: ['Retail', 'Commercial', 'Prime Location'].slice(0, randomInt(1, 3)),
      featured: i === 0,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: 10,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Parking (4)
  ...Array.from({ length: 4 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 5) % cities.length];
    return {
      id: `PRK_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.PARKING,
      title: `${['Secure', 'Covered', 'Valet', 'Self-Park'][i]} Parking ${loc.area}`,
      description: `Convenient parking ${i < 2 ? 'garage' : 'lot'} in ${loc.city} with ${['24/7 security', 'attended', 'gated', 'open access'][i]}.`,
      location: { ...loc, address: `${700 + i} Parking Lane` },
      images: Array.from({ length: 3 }, (_, j) => `https://picsum.photos/seed/prk${i}${j}/800/600`),
      price: { amount: [1245, 2075, 16600, 29050][i], unit: (['hour', 'day', 'month', 'month'] as const)[i], currency: 'INR' },
      rating: 4.0 + Math.random() * 1.0,
      reviewsCount: randomInt(20, 500),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: true },
      highlights: ['Security cameras', 'Well-lit', 'Easy access', 'EV charging'],
      specs: {
        totalSpaces: [50, 200, 500, 1000][i],
        coveredSpaces: randomInt(0, 200),
        evChargingStations: randomInt(0, 10),
        heightClearance: [7, 7, 8, 8.5][i],
        valetAvailable: randomBool(),
        securityCameras: true,
        monthlyPasses: true,
        overnightParking: randomBool(),
      },
      rules: ['No overnight parking without pass', 'No vehicle repairs on-site', 'Management not responsible for valuables', 'EV charging first-come first-served'],
      owner: generateOwner(i + 45),
      tags: ['Downtown', 'Monthly', 'Daily'].slice(0, randomInt(1, 3)),
      featured: false,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: mockOwners[1].id,
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: 5,
      updatedAt: new Date().toISOString(),
    };
  }),

  // Studios (4)
  ...Array.from({ length: 4 }, (_, i): UnifiedListing => {
    const loc = cities[(i + 7) % cities.length];
    const owner = mockOwners[1];
    return {
      id: `STD_${String(i + 1).padStart(3, '0')}`,
      type: AssetType.STUDIO,
      title: `${['Photo', 'Video', 'Podcast', 'Dance'][i]} Studio ${loc.area}`,
      description: `Professional ${['photo', 'video', 'podcast', 'dance'][i]} studio in ${loc.city} with equipment and flexible hours.`,
      location: { ...loc, address: `${800 + i} Studio Row` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/std${i}${j}/800/600`),
      price: { amount: [4150, 6225, 3320, 2905][i], unit: 'hour', currency: 'INR' },
      rating: 4.7 + Math.random() * 0.3,
      reviewsCount: randomInt(15, 400),
      availability: { from: '2024-02-01', to: '2025-12-31', instantBook: true },
      highlights: ['Professional equipment', 'Lighting included', 'Green room', 'Editing suite'],
      specs: {
        size: [800, 1200, 400, 1000][i],
        ceilingHeight: [12, 16, 10, 14][i],
        naturalLight: randomBool(),
        blackoutAvailable: randomBool(),
        greenScreen: randomBool(),
        cycloramaWall: randomBool(),
        dressingRoom: randomBool(),
        kitchenette: randomBool(),
        wifi: true,
        airConditioning: true,
      },
      rules: ['Equipment training required', 'Clean up after use', 'No smoking', 'Booking minimum 2 hours'],
      owner: generateOwner(i + 50),
      tags: ['Creative', 'Production', 'Photography'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
      // Unified fields
      ownerId: owner.id,
      agentId: 'agent_001',
      managementStatus: 'live',
      submittedAt: new Date(Date.now() - randomInt(30, 60) * 86400000).toISOString(),
      approvedAt: new Date(Date.now() - randomInt(10, 30) * 86400000).toISOString(),
      commissionRate: 12,
      updatedAt: new Date().toISOString(),
    };
  }),
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export function getListingById(id: string): UnifiedListing | undefined {
  return unifiedListings.find(l => l.id === id);
}

export function getListingsByOwner(ownerId: string): UnifiedListing[] {
  return unifiedListings.filter(l => l.ownerId === ownerId);
}

export function getListingsByAgent(agentId: string): UnifiedListing[] {
  return unifiedListings.filter(l => l.agentId === agentId);
}

export function searchListings(query: string, filters?: {
  types?: AssetTypeValue[];
  priceMin?: number;
  priceMax?: number;
  location?: string;
  instantBook?: boolean;
}): UnifiedListing[] {
  let results = unifiedListings.filter(l => l.managementStatus === 'live');
  
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(l => 
      l.title.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q) ||
      l.location.city.toLowerCase().includes(q) ||
      l.location.area.toLowerCase().includes(q)
    );
  }
  
  if (filters?.types?.length) {
    results = results.filter(l => filters.types!.includes(l.type));
  }
  
  if (filters?.priceMin !== undefined) {
    results = results.filter(l => l.price.amount >= filters.priceMin!);
  }
  
  if (filters?.priceMax !== undefined) {
    results = results.filter(l => l.price.amount <= filters.priceMax!);
  }
  
  if (filters?.location) {
    const loc = filters.location.toLowerCase();
    results = results.filter(l => 
      l.location.city.toLowerCase().includes(loc) ||
      l.location.area.toLowerCase().includes(loc)
    );
  }
  
  if (filters?.instantBook !== undefined) {
    results = results.filter(l => l.availability.instantBook === filters.instantBook);
  }
  
  return results;
}

export function getFeaturedListings(limit: number = 6): UnifiedListing[] {
  return unifiedListings
    .filter(l => l.featured && l.managementStatus === 'live')
    .slice(0, limit);
}

// ============================================================================
// WALLET & COMMISSION DATA
// ============================================================================

export interface WalletSummary {
  balance: number;
  pendingBalance: number;
  lifetimeEarnings: number;
  totalWithdrawn: number;
  currency: string;
}

// Extend the original WalletSummary from WalletCard
export interface ExtendedWalletSummary extends WalletSummary {
  pendingBalance: number;
}

export interface WalletTransaction {
  id: string;
  type: 'commission' | 'withdrawal' | 'refund' | 'adjustment' | 'booking_payment';
  amount: number;
  description: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
  metadata?: {
    listingId?: string;
    listingTitle?: string;
    bookingId?: string;
  };
}

// Generate wallet data based on actual listings
export function generateOwnerWallet(ownerId: string): { wallet: WalletSummary; transactions: WalletTransaction[] } {
  const ownerListings = getListingsByOwner(ownerId);
  const totalBookings = ownerListings.reduce((sum, l) => sum + (l.reviewsCount > 0 ? Math.floor(l.reviewsCount / 10) : 0), 0);
  
  const lifetimeEarnings = totalBookings * 1500; // Approximate
  const totalWithdrawn = lifetimeEarnings * 0.7;
  const balance = lifetimeEarnings * 0.25;
  const pendingBalance = lifetimeEarnings * 0.05;
  
  const transactions: WalletTransaction[] = ownerListings.slice(0, 5).map((listing, i) => ({
    id: `txn_owner_${ownerId}_${i}`,
    type: 'booking_payment',
    amount: listing.price.amount * (listing.price.unit === 'day' ? 3 : 1),
    description: `Booking - ${listing.title}`,
    status: 'completed',
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    metadata: {
      listingId: listing.id,
      listingTitle: listing.title,
    },
  }));
  
  return {
    wallet: {
      balance,
      pendingBalance,
      lifetimeEarnings,
      totalWithdrawn,
      currency: 'INR',
    },
    transactions,
  };
}

export function generateAgentWallet(agentId: string): { wallet: WalletSummary; transactions: WalletTransaction[] } {
  const agentListings = getListingsByAgent(agentId);
  const commissions = agentListings.reduce((sum, l) => {
    const rate = l.commissionRate || 10;
    const bookings = Math.floor(l.reviewsCount / 8);
    return sum + (l.price.amount * bookings * (rate / 100));
  }, 0);
  
  const transactions: WalletTransaction[] = agentListings.slice(0, 5).map((listing, i) => {
    const commissionRate = listing.commissionRate || 10;
    const bookingAmount = listing.price.amount * 3;
    const commission = bookingAmount * (commissionRate / 100);
    
    return {
      id: `txn_agent_${agentId}_${i}`,
      type: 'commission',
      amount: commission,
      description: `Commission from ${listing.title}`,
      status: 'completed',
      createdAt: new Date(Date.now() - i * 86400000).toISOString(),
      metadata: {
        listingId: listing.id,
        listingTitle: listing.title,
      },
    };
  });
  
  return {
    wallet: {
      balance: commissions * 0.3,
      pendingBalance: commissions * 0.2,
      lifetimeEarnings: commissions,
      totalWithdrawn: commissions * 0.5,
      currency: 'INR',
    },
    transactions,
  };
}

// ============================================================================
// BACKWARD COMPATIBILITY EXPORTS
// ============================================================================

// Export mockAssets compatible interface
export const mockAssets: Asset[] = unifiedListings.filter(l => l.managementStatus === 'live');

// Export getAssetById
export function getAssetById(id: string): Asset | undefined {
  return getListingById(id);
}

// Export simulateSearch
export function simulateSearch(filters: {
  query?: string;
  location?: string;
  types?: AssetTypeValue[];
  instantBook?: boolean;
  priceMin?: number;
  priceMax?: number;
}): Asset[] {
  return searchListings(filters.query || '', filters);
}

// Export getFeaturedAssets
export function getFeaturedAssets(): Promise<Asset[]> {
  return Promise.resolve(getFeaturedListings(8));
}

// Export AgentListing compatible data
export function getAgentListings(agentId?: string): AgentListing[] {
  const listings = agentId ? getListingsByAgent(agentId) : unifiedListings;
  
  return listings.map(l => ({
    id: l.id,
    title: l.title,
    type: l.type,
    location: `${l.location.area}, ${l.location.city}`,
    price: l.price,
    ownerId: l.ownerId,
    ownerName: mockOwners.find(o => o.id === l.ownerId)?.name || 'Unknown',
    createdByAgentId: l.agentId,
    status: l.managementStatus === 'pending_approval' ? 'submitted' : l.managementStatus,
    createdAt: l.createdAt,
    submittedAt: l.submittedAt,
    approvedAt: l.approvedAt,
    images: l.images,
    changeRequests: l.changeRequests,
  }));
}

// Export for owner dashboard
export function getOwnerDashboardData(ownerId: string) {
  const listings = getListingsByOwner(ownerId);
  const { wallet, transactions } = generateOwnerWallet(ownerId);
  
  return {
    listings,
    stats: {
      totalListings: listings.length,
      liveListings: listings.filter(l => l.managementStatus === 'live').length,
      pendingApprovals: listings.filter(l => l.managementStatus === 'pending_approval').length,
      totalBookings: listings.reduce((sum, l) => sum + Math.floor(l.reviewsCount / 10), 0),
    },
    wallet,
    transactions,
  };
}
