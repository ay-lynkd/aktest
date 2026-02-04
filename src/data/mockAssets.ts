import type { Asset, Booking, Enquiry, User, Review, SavedAsset } from '../types';
import { AssetType } from '../types';
import { allCategories as cats } from './categoryConfig';
export const allCategories = cats;

// Helper to generate consistent IDs
const generateId = (prefix: string, index: number) => `${prefix}_${String(index).padStart(3, '0')}`;

// Helper for random array element
const random = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomBool = () => Math.random() > 0.5;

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

const generateOwner = (index: number) => ({
  id: `owner_${index}`,
  name: ownerNames[index % ownerNames.length],
  verified: randomBool(),
  responseTime: random(['Within 1 hour', 'Within 3 hours', 'Within 12 hours', 'Within 24 hours']),
  rating: randomInt(4, 5) + Math.random(),
  reviewCount: randomInt(10, 500),
});

// Generate 60 assets across all types
export const mockAssets: Asset[] = [
  // HOTELS (6)
  ...Array.from({ length: 6 }, (_, i) => {
    const loc = cities[i % cities.length];
    return {
      id: generateId('HTL', i + 1),
      type: AssetType.HOTEL,
      title: `${['Grand', 'Urban', 'Metropolitan', 'Boutique', 'Executive', 'Central'][i]} ${loc.city} Hotel`,
      description: `Premium hotel in the heart of ${loc.area}. Features modern amenities, exceptional service, and convenient access to business districts and attractions.`,
      location: { ...loc, address: `${100 + i} Main Street` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/hotel${i}${j}/800/600`),
      price: { amount: [12450, 16600, 14940, 20750, 9960, 24900][i], unit: 'day', currency: 'INR' },
      rating: 4 + Math.random(),
      reviewsCount: randomInt(50, 2000),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: true },
      highlights: ['Concierge service', 'Fitness center', 'Business center', 'Room service'],
      specs: {
        stars: [4, 4, 5, 5, 3, 5][i],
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
    } as Asset;
  }),

  // HOMES (8)
  ...Array.from({ length: 8 }, (_, i) => {
    const loc = cities[(i + 2) % cities.length];
    return {
      id: generateId('HOM', i + 1),
      type: AssetType.HOME,
      title: `${['Modern', 'Cozy', 'Spacious', 'Designer', 'Charming', 'Luxury', 'Urban', 'Seaside'][i]} ${['Loft', 'Apartment', 'House', 'Condo', 'Townhouse', 'Villa'][i % 6]}`,
      description: `Beautiful ${['loft', 'apartment', 'home'][i % 3]} in ${loc.area}. Perfect for extended stays with full amenities and comfortable living spaces.`,
      location: { ...loc, address: `${200 + i} Residential Ave` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/home${i}${j}/800/600`),
      price: { amount: [6640, 9960, 7885, 14940, 6225, 20750, 9130, 11620][i], unit: random(['day', 'week']), currency: 'INR' },
      rating: 4.2 + Math.random() * 0.8,
      reviewsCount: randomInt(20, 800),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: randomBool() },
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
    } as Asset;
  }),

  // COWORKING (6)
  ...Array.from({ length: 6 }, (_, i) => {
    const loc = cities[(i + 4) % cities.length];
    return {
      id: generateId('CWK', i + 1),
      type: AssetType.COWORKING,
      title: `${['Innovate', 'Create', 'Launch', 'Build', 'Design', 'Tech'][i]} Hub ${loc.area}`,
      description: `Modern coworking space in ${loc.city} with flexible desk options, private offices, and meeting rooms. Perfect for freelancers and startups.`,
      location: { ...loc, address: `${300 + i} Innovation Blvd` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/cw${i}${j}/800/600`),
      price: { amount: [2075, 2905, 2490, 3735, 33200, 41500][i], unit: ['day', 'day', 'day', 'day', 'month', 'month'][i], currency: 'INR' },
      rating: 4.3 + Math.random() * 0.7,
      reviewsCount: randomInt(30, 600),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: true },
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
    } as Asset;
  }),

  // SHOPS (5)
  ...Array.from({ length: 5 }, (_, i) => {
    const loc = cities[(i + 1) % cities.length];
    return {
      id: generateId('SHP', i + 1),
      type: AssetType.SHOP,
      title: `${['Prime', 'Trendy', 'High-traffic', 'Corner', 'Boutique'][i]} Retail ${loc.area}`,
      description: `Excellent retail opportunity on busy street in ${loc.city}. High foot traffic, great visibility, perfect for pop-ups or permanent stores.`,
      location: { ...loc, address: `${400 + i} Commerce St` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/shop${i}${j}/800/600`),
      price: { amount: [12450, 16600, 9960, 24900, 207500][i], unit: ['day', 'day', 'day', 'day', 'month'][i], currency: 'INR' },
      rating: 4 + Math.random() * 0.9,
      reviewsCount: randomInt(10, 200),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: false },
      highlights: ['Street frontage', 'High foot traffic', 'Display windows', 'Storage room'],
      specs: {
        size: [800, 1200, 600, 2000, 3000][i],
        frontage: [20, 30, 15, 40, 50][i],
        ceilingHeight: 12,
        storageRoom: randomBool(),
        basement: randomBool(),
        footfall: randomInt(1000, 15000),
        nearby: 'Restaurants, offices, transit',
        demographics: 'Urban professionals, tourists',
      },
      rules: ['Insurance required', 'No permanent modifications', 'Hours subject to mall regulations', 'Signage approval needed'],
      owner: generateOwner(i + 30),
      tags: ['Pop-up', 'Retail', 'High-traffic'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),

  // EVENT VENUES (6)
  ...Array.from({ length: 6 }, (_, i) => {
    const loc = cities[(i + 3) % cities.length];
    return {
      id: generateId('VEN', i + 1),
      type: AssetType.EVENT_VENUE,
      title: `${['Grand', 'Rooftop', 'Industrial', 'Elegant', 'Modern', 'Garden'][i]} Event Space`,
      description: `Versatile venue perfect for weddings, corporate events, and celebrations in ${loc.city}. Stunning architecture and full-service options.`,
      location: { ...loc, address: `${500 + i} Celebration Way` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/venue${i}${j}/800/600`),
      price: { amount: [41500, 66400, 33200, 99600, 49800, 24900][i], unit: ['day', 'day', 'day', 'day', 'day', 'hour'][i], currency: 'INR' },
      rating: 4.4 + Math.random() * 0.6,
      reviewsCount: randomInt(25, 400),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: false },
      highlights: ['Flexible layout', 'AV equipment', 'Catering kitchen', 'Scenic views'],
      specs: {
        capacity: [200, 150, 100, 300, 180, 80][i],
        theater: [150, 120, 80, 250, 150, 60][i],
        banquet: [120, 100, 60, 200, 140, 50][i],
        cocktail: [200, 150, 100, 300, 180, 80][i],
        classroom: [80, 60, 40, 120, 90, 30][i],
        indoor: true,
        outdoor: randomBool(),
        size: randomInt(2000, 10000),
        stages: randomInt(1, 3),
        rooms: randomInt(0, 4),
        catering: randomBool(),
        av: true,
        lighting: randomBool(),
        parking: randomBool(),
        alcohol: randomBool(),
      },
      rules: ['Event insurance required', 'Licensed catering only', 'Capacity strictly enforced', 'Cleanup included in fee'],
      owner: generateOwner(i + 40),
      tags: ['Wedding', 'Corporate', 'Party'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),

  // WAREHOUSES (5)
  ...Array.from({ length: 5 }, (_, i) => {
    const loc = cities[(i + 5) % cities.length];
    return {
      id: generateId('WRH', i + 1),
      type: AssetType.WAREHOUSE,
      title: `${['Distribution', 'Logistics', 'Storage', 'Industrial', 'Fulfillment'][i]} Center ${loc.city}`,
      description: `Strategic warehouse location with excellent transport links. Modern facilities with advanced security and climate control options.`,
      location: { ...loc, address: `${600 + i} Logistics Pkwy` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/wh${i}${j}/800/600`),
      price: { amount: [208, 249, 166, 332, 415][i], unit: 'month', currency: 'INR' },
      rating: 4.2 + Math.random() * 0.8,
      reviewsCount: randomInt(15, 300),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: false },
      highlights: ['Loading docks', 'Climate control', '24/7 security', 'Cross-dock capable'],
      specs: {
        size: [10000, 25000, 5000, 50000, 75000][i],
        clearHeight: [18, 24, 16, 32, 36][i],
        columnSpacing: '50x50',
        floorLoad: '5000 psf',
        loadingDocks: [4, 8, 2, 12, 16][i],
        driveInDoors: [2, 4, 1, 6, 8][i],
        truckCourt: 120,
        railSiding: randomBool(),
        climate: randomBool(),
        sprinkler: true,
        security: true,
        officeSpace: randomBool(),
        hazmat: randomBool(),
      },
      rules: ['Insurance certificate required', 'Hazmat storage restrictions apply', 'Truck scheduling required', 'Security protocols mandatory'],
      owner: generateOwner(i + 50),
      tags: ['Logistics', 'Storage', 'Distribution'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),

  // PARKING (5)
  ...Array.from({ length: 5 }, (_, i) => {
    const loc = cities[i % cities.length];
    return {
      id: generateId('PRK', i + 1),
      type: AssetType.PARKING,
      title: `${['Secure', 'Covered', 'Downtown', 'Garage', 'Valet'][i]} Parking ${loc.area}`,
      description: `Convenient parking in ${loc.city} with ${['covered', 'secure', 'valet'][i % 3]} options. Close to offices, restaurants, and entertainment.`,
      location: { ...loc, address: `${700 + i} Parking Lane` },
      images: Array.from({ length: 3 }, (_, j) => `https://picsum.photos/seed/park${i}${j}/800/600`),
      price: { amount: [1245, 2075, 996, 16600, 24900][i], unit: ['hour', 'day', 'hour', 'month', 'month'][i], currency: 'INR' },
      rating: 4 + Math.random() * 1,
      reviewsCount: randomInt(20, 500),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: true },
      highlights: ['24/7 access', 'Security cameras', 'Well-lit', 'Easy in/out'],
      specs: {
        spaces: randomInt(20, 200),
        spaceType: ['Compact', 'Standard', 'Oversized', 'EV', 'Handicap'][i],
        size: '9x18',
        covered: randomBool(),
        gated: randomBool(),
        security: randomBool(),
        attendant: randomBool(),
        ev: i === 3 || randomBool(),
        handicap: true,
        valet: i === 4,
      },
      rules: ['No overnight without permit', 'Monthly passes auto-renew', 'No vehicle maintenance in space', 'Visitor parking limited to 2 hours'],
      owner: generateOwner(i + 60),
      tags: ['Downtown', 'Monthly', 'Secure'].slice(0, randomInt(1, 3)),
      featured: i === 0,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),

  // BILLBOARDS (5)
  ...Array.from({ length: 5 }, (_, i) => {
    const loc = cities[(i + 2) % cities.length];
    return {
      id: generateId('BLB', i + 1),
      type: AssetType.BILLBOARD,
      title: `${['Premium', 'Highway', 'Downtown', 'Digital', 'Iconic'][i]} Billboard ${loc.city}`,
      description: `High-visibility billboard on major ${loc.city} thoroughfare. Excellent traffic counts and prime positioning for maximum exposure.`,
      location: { ...loc, address: `${800 + i} Highway ${randomInt(1, 99)}` },
      images: Array.from({ length: 3 }, (_, j) => `https://picsum.photos/seed/bill${i}${j}/800/600`),
      price: { amount: [124500, 249000, 66400, 415000, 207500][i], unit: 'month', currency: 'INR' },
      rating: 4.2 + Math.random() * 0.8,
      reviewsCount: randomInt(5, 150),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: false },
      highlights: ['High traffic', 'Illuminated', 'Prime visibility', 'Permits included'],
      specs: {
        dimensions: ['14x48', '10x30', '20x60', 'Digital', '14x48'][i],
        size: [672, 300, 1200, 0, 672][i],
        type: ['Static', 'Static', 'Static', 'Digital', 'Backlit'][i],
        height: [20, 15, 25, 12, 22][i],
        facing: ['East', 'West', 'North', 'South', 'East'][i],
        traffic: [50000, 80000, 30000, 120000, 60000][i],
        speed: '45 mph',
        visibility: 800,
        illumination: randomBool(),
        digital: i === 3,
        rotation: randomBool(),
        permits: true,
        installation: true,
      },
      rules: ['Artwork approval required', '7-day lead time for production', 'Content restrictions apply', 'Minimum 3-month commitment'],
      owner: generateOwner(i + 70),
      tags: ['High-traffic', 'Illuminated', 'Prime'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),

  // LAND (5)
  ...Array.from({ length: 5 }, (_, i) => {
    const loc = cities[(i + 6) % cities.length];
    return {
      id: generateId('LND', i + 1),
      type: AssetType.LAND,
      title: `${['Development', 'Event', 'Agricultural', 'Commercial', 'Industrial'][i]} Land ${loc.area}`,
      description: `Versatile land parcel in ${loc.city} suitable for ${['events', 'storage', 'agriculture', 'commercial use', 'industrial'][i]}. Flexible lease terms.`,
      location: { ...loc, address: `${900 + i} Rural Route ${randomInt(1, 50)}` },
      images: Array.from({ length: 4 }, (_, j) => `https://picsum.photos/seed/land${i}${j}/800/600`),
      price: { amount: [41500, 66400, 24900, 99600, 166000][i], unit: ['day', 'day', 'month', 'month', 'month'][i], currency: 'INR' },
      rating: 3.8 + Math.random() * 1,
      reviewsCount: randomInt(5, 100),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: false },
      highlights: ['Flat terrain', 'Road access', 'Utilities available', 'Flexible use'],
      specs: {
        size: [5, 10, 20, 15, 50][i],
        zoning: ['Commercial', 'Mixed Use', 'Agricultural', 'Commercial', 'Industrial'][i],
        terrain: ['Flat', 'Gently Sloping', 'Flat', 'Flat', 'Gravel'][i],
        frontage: [200, 400, 100, 300, 500][i],
        access: true,
        utilities: randomBool(),
        water: randomBool(),
        electricity: randomBool(),
        fencing: randomBool(),
        gates: randomBool(),
      },
      rules: ['Use restrictions per zoning', 'Environmental assessment may be required', 'No permanent structures without approval', 'Insurance certificate required'],
      owner: generateOwner(i + 80),
      tags: ['Event-ready', 'Commercial', 'Flexible'].slice(0, randomInt(1, 3)),
      featured: i === 0,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),

  // STUDIOS (5)
  ...Array.from({ length: 5 }, (_, i) => {
    const loc = cities[(i + 7) % cities.length];
    return {
      id: generateId('STD', i + 1),
      type: AssetType.STUDIO,
      title: `${['Professional', 'Creative', 'Photo', 'Film', 'Podcast'][i]} Studio ${loc.area}`,
      description: `Fully-equipped production studio in ${loc.city} with ${['cyc wall', 'green screen', 'professional lighting', 'multiple sets', 'podcast setup'][i]}.`,
      location: { ...loc, address: `${1000 + i} Studio Row` },
      images: Array.from({ length: 5 }, (_, j) => `https://picsum.photos/seed/studio${i}${j}/800/600`),
      price: { amount: [4150, 6225, 3320, 8300, 2905][i], unit: 'hour', currency: 'INR' },
      rating: 4.5 + Math.random() * 0.5,
      reviewsCount: randomInt(30, 400),
      availability: { from: '2024-02-01', to: '2024-12-31', instantBook: false },
      highlights: ['Professional lighting', 'Equipment included', 'Green room', 'High ceilings'],
      specs: {
        size: [800, 1500, 600, 2000, 400][i],
        width: [30, 40, 25, 50, 20][i],
        depth: [25, 35, 20, 40, 18][i],
        ceilingHeight: [12, 16, 10, 20, 9][i],
        cYC: randomBool(),
        greenScreen: randomBool(),
        cameras: randomBool(),
        lighting: true,
        audio: randomBool(),
        teleprompter: randomBool(),
        drones: randomBool(),
        makeup: randomBool(),
        greenRoom: randomBool(),
        kitchen: randomBool(),
        shower: randomBool(),
        wifi: true,
        ac: true,
      },
      rules: ['4-hour minimum booking', 'Equipment damage liability', 'Cleanup required after shoot', 'No smoking in studio'],
      owner: generateOwner(i + 90),
      tags: ['Photo', 'Video', 'Podcast'].slice(0, randomInt(1, 3)),
      featured: i < 2,
      createdAt: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    } as Asset;
  }),
];

// Generate mock bookings
export const mockBookings: Booking[] = [
  {
    id: 'BK_001',
    assetId: 'HTL_001',
    asset: mockAssets.find(a => a.id === 'HTL_001')!,
    userId: 'user_001',
    status: 'confirmed',
    startDate: '2024-03-15',
    endDate: '2024-03-18',
    duration: 3,
    durationUnit: 'day',
    totalPrice: 450,
    createdAt: '2024-02-20T10:30:00Z',
  },
  {
    id: 'BK_002',
    assetId: 'CWK_003',
    asset: mockAssets.find(a => a.id === 'CWK_003')!,
    userId: 'user_001',
    status: 'active',
    startDate: '2024-02-01',
    endDate: '2024-02-29',
    duration: 1,
    durationUnit: 'month',
    totalPrice: 400,
    createdAt: '2024-01-25T14:20:00Z',
  },
  {
    id: 'BK_003',
    assetId: 'VEN_002',
    asset: mockAssets.find(a => a.id === 'VEN_002')!,
    userId: 'user_001',
    status: 'pending',
    startDate: '2024-05-20',
    endDate: '2024-05-20',
    duration: 1,
    durationUnit: 'day',
    totalPrice: 800,
    createdAt: '2024-02-15T09:00:00Z',
  },
];

// Generate mock enquiries
export const mockEnquiries: Enquiry[] = [
  {
    id: 'ENQ_001',
    assetId: 'BLB_001',
    asset: mockAssets.find(a => a.id === 'BLB_001')!,
    userId: 'user_001',
    status: 'negotiating',
    proposedPrice: 1200,
    message: 'Interested in a 6-month campaign. Can you offer volume pricing?',
    startDate: '2024-04-01',
    endDate: '2024-09-30',
    createdAt: '2024-02-18T11:00:00Z',
    messages: [],
  },
  {
    id: 'ENQ_002',
    assetId: 'WRH_002',
    asset: mockAssets.find(a => a.id === 'WRH_002')!,
    userId: 'user_001',
    status: 'open',
    message: 'Need 5,000 sq ft for Q2 fulfillment operations. Is loading dock available 24/7?',
    createdAt: '2024-02-22T16:45:00Z',
    messages: [],
  },
];

// Generate mock user
export const mockUser: User = {
  id: 'user_001',
  name: 'Demo User',
  email: 'demo@bookanyspace.com',
  phone: '+1 (555) 123-4567',
  avatar: 'https://picsum.photos/seed/user1/200/200',
  verified: true,
  verificationStatus: {
    email: true,
    phone: true,
    identity: true,
  },
  preferences: {
    currency: 'INR',
    language: 'en',
    theme: 'system',
  },
};

// Generate mock saved assets
export const mockSavedAssets: SavedAsset[] = [
  {
    id: 'SAV_001',
    asset: mockAssets.find(a => a.id === 'HOM_003')!,
    savedAt: '2024-02-10T10:00:00Z',
    notes: 'Perfect for family vacation',
  },
  {
    id: 'SAV_002',
    asset: mockAssets.find(a => a.id === 'STD_001')!,
    savedAt: '2024-02-12T14:30:00Z',
  },
  {
    id: 'SAV_003',
    asset: mockAssets.find(a => a.id === 'SHP_002')!,
    savedAt: '2024-02-14T09:15:00Z',
    notes: 'Good foot traffic for pop-up',
  },
];

// Generate mock reviews
export const mockReviews: Review[] = [
  {
    id: 'REV_001',
    author: 'Sarah Johnson',
    rating: 5,
    date: '2024-02-01',
    content: 'Excellent space, exactly as described. Host was very responsive.',
    helpful: 12,
  },
  {
    id: 'REV_002',
    author: 'Michael Chen',
    rating: 4,
    date: '2024-01-28',
    content: 'Great location and amenities. Would book again.',
    helpful: 8,
  },
  {
    id: 'REV_003',
    author: 'Emily Davis',
    rating: 5,
    date: '2024-01-20',
    content: 'Perfect for our team offsite. All equipment worked flawlessly.',
    helpful: 15,
  },
];

// API simulation helpers
export const simulateApiCall = <T>(data: T, delay = 500): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

export const simulateSearch = async (filters: Record<string, unknown>): Promise<Asset[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  let results = [...mockAssets];
  
  const types = filters.types as string[] | undefined;
  if (types && Array.isArray(types) && types.length > 0) {
    results = results.filter(a => types.includes(a.type));
  }
  
  if (filters.query && typeof filters.query === 'string') {
    const q = filters.query.toLowerCase();
    results = results.filter(a => 
      a.title.toLowerCase().includes(q) ||
      a.location.city.toLowerCase().includes(q) ||
      a.location.area.toLowerCase().includes(q)
    );
  }
  
  if (filters.location && typeof filters.location === 'string') {
    const loc = filters.location.toLowerCase();
    results = results.filter(a => 
      a.location.city.toLowerCase().includes(loc) ||
      a.location.area.toLowerCase().includes(loc)
    );
  }
  
  const priceMin = filters.priceMin as number | undefined;
  if (priceMin && typeof priceMin === 'number') {
    results = results.filter(a => a.price.amount >= priceMin);
  }
  
  const priceMax = filters.priceMax as number | undefined;
  if (priceMax && typeof priceMax === 'number') {
    results = results.filter(a => a.price.amount <= priceMax);
  }
  
  if (filters.instantBook === true) {
    results = results.filter(a => a.availability.instantBook);
  }
  
  return results;
};

export const getAssetById = async (id: string): Promise<Asset | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockAssets.find(a => a.id === id);
};

export const getAssetsByType = async (type: string): Promise<Asset[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockAssets.filter(a => a.type === type);
};

export const getFeaturedAssets = async (): Promise<Asset[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockAssets.filter(a => a.featured);
};
