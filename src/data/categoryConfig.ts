import { AssetType, type CategoryConfig, type PriceUnit, type AssetTypeValue } from '../types';

export const categoryConfigs: Record<AssetTypeValue, CategoryConfig> = {
  [AssetType.HOTEL]: {
    type: AssetType.HOTEL,
    label: 'Hotel',
    labelPlural: 'Hotels',
    icon: 'Building2',
    description: 'Professional hospitality with full amenities and services',
    searchPlaceholder: 'Find hotels by city or area',
    unitOptions: ['day', 'week'],
    instantBookDefault: true,
    requiresEnquiry: false,
    cardSpecFields: ['stars', 'rooms', 'wifi', 'breakfast'],
    detailSpecSections: [
      {
        title: 'Property Details',
        fields: [
          { key: 'stars', label: 'Star Rating', format: 'number' },
          { key: 'rooms', label: 'Total Rooms', format: 'number' },
          { key: 'floors', label: 'Floors', format: 'number' },
          { key: 'builtYear', label: 'Year Built', format: 'number' },
        ],
      },
      {
        title: 'Amenities',
        fields: [
          { key: 'wifi', label: 'WiFi', format: 'boolean' },
          { key: 'pool', label: 'Swimming Pool', format: 'boolean' },
          { key: 'gym', label: 'Fitness Center', format: 'boolean' },
          { key: 'spa', label: 'Spa', format: 'boolean' },
          { key: 'restaurant', label: 'Restaurant', format: 'boolean' },
          { key: 'parking', label: 'Parking', format: 'boolean' },
          { key: 'breakfast', label: 'Breakfast Included', format: 'boolean' },
          { key: 'concierge', label: 'Concierge', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'stars', label: 'Star Rating', type: 'select', options: [3, 4, 5] },
      { key: 'wifi', label: 'WiFi', type: 'boolean' },
      { key: 'pool', label: 'Pool', type: 'boolean' },
      { key: 'breakfast', label: 'Breakfast', type: 'boolean' },
      { key: 'parking', label: 'Parking', type: 'boolean' },
    ],
    useCases: ['Business travel', 'Family vacation', 'Luxury stay', 'Extended stay'],
  },

  [AssetType.HOME]: {
    type: AssetType.HOME,
    label: 'Home',
    labelPlural: 'Homes',
    icon: 'Home',
    description: 'Private residences, apartments, and vacation rentals',
    searchPlaceholder: 'Find homes and apartments',
    unitOptions: ['day', 'week', 'month'],
    instantBookDefault: true,
    requiresEnquiry: false,
    cardSpecFields: ['bedrooms', 'bathrooms', 'guests', 'kitchen'],
    detailSpecSections: [
      {
        title: 'Property Details',
        fields: [
          { key: 'propertyType', label: 'Type', format: 'text' },
          { key: 'bedrooms', label: 'Bedrooms', format: 'number' },
          { key: 'bathrooms', label: 'Bathrooms', format: 'number' },
          { key: 'guests', label: 'Max Guests', format: 'number' },
          { key: 'size', label: 'Property Size', format: 'area', unit: 'sq ft' },
        ],
      },
      {
        title: 'Features',
        fields: [
          { key: 'kitchen', label: 'Kitchen', format: 'boolean' },
          { key: 'wifi', label: 'WiFi', format: 'boolean' },
          { key: 'ac', label: 'Air Conditioning', format: 'boolean' },
          { key: 'heating', label: 'Heating', format: 'boolean' },
          { key: 'washer', label: 'Washer', format: 'boolean' },
          { key: 'dryer', label: 'Dryer', format: 'boolean' },
          { key: 'parking', label: 'Parking', format: 'boolean' },
          { key: 'garden', label: 'Garden/Yard', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'bedrooms', label: 'Bedrooms', type: 'range', min: 1, max: 10 },
      { key: 'bathrooms', label: 'Bathrooms', type: 'range', min: 1, max: 5 },
      { key: 'guests', label: 'Guests', type: 'range', min: 1, max: 16 },
      { key: 'kitchen', label: 'Kitchen', type: 'boolean' },
      { key: 'wifi', label: 'WiFi', type: 'boolean' },
      { key: 'parking', label: 'Parking', type: 'boolean' },
    ],
    useCases: ['Family trip', 'Remote work', 'Extended stay', 'City break'],
  },

  [AssetType.COWORKING]: {
    type: AssetType.COWORKING,
    label: 'Coworking',
    labelPlural: 'Coworking Spaces',
    icon: 'Users',
    description: 'Shared and private office spaces for individuals and teams',
    searchPlaceholder: 'Find workspace near you',
    unitOptions: ['hour', 'day', 'month'],
    instantBookDefault: true,
    requiresEnquiry: false,
    cardSpecFields: ['desks', 'meetingRooms', 'wifi', 'coffee'],
    detailSpecSections: [
      {
        title: 'Workspace',
        fields: [
          { key: 'desks', label: 'Hot Desks', format: 'number' },
          { key: 'privateOffices', label: 'Private Offices', format: 'number' },
          { key: 'meetingRooms', label: 'Meeting Rooms', format: 'number' },
          { key: 'phoneBooths', label: 'Phone Booths', format: 'number' },
          { key: 'size', label: 'Total Area', format: 'area', unit: 'sq ft' },
        ],
      },
      {
        title: 'Amenities',
        fields: [
          { key: 'wifi', label: 'High-Speed WiFi', format: 'boolean' },
          { key: 'coffee', label: 'Free Coffee/Tea', format: 'boolean' },
          { key: 'printing', label: 'Printing', format: 'boolean' },
          { key: 'lockers', label: 'Lockers', format: 'boolean' },
          { key: 'kitchen', label: 'Kitchen', format: 'boolean' },
          { key: 'events', label: 'Events Space', format: 'boolean' },
          { key: '24_7', label: '24/7 Access', format: 'boolean' },
          { key: 'mailHandling', label: 'Mail Handling', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'desks', label: 'Min Desks', type: 'range', min: 1, max: 100 },
      { key: 'meetingRooms', label: 'Meeting Rooms', type: 'boolean' },
      { key: '24_7', label: '24/7 Access', type: 'boolean' },
      { key: 'wifi', label: 'High-Speed WiFi', type: 'boolean' },
    ],
    useCases: ['Solo work', 'Team office', 'Meeting', 'Workshop'],
  },

  [AssetType.SHOP]: {
    type: AssetType.SHOP,
    label: 'Shop',
    labelPlural: 'Retail Spaces',
    icon: 'Store',
    description: 'Retail storefronts and commercial spaces for pop-ups',
    searchPlaceholder: 'Find retail space by area',
    unitOptions: ['day', 'week', 'month'],
    instantBookDefault: false,
    requiresEnquiry: true,
    cardSpecFields: ['frontage', 'size', 'footfall', 'storage'],
    detailSpecSections: [
      {
        title: 'Space Details',
        fields: [
          { key: 'size', label: 'Floor Area', format: 'area', unit: 'sq ft' },
          { key: 'frontage', label: 'Street Frontage', format: 'dimension', unit: 'ft' },
          { key: 'ceilingHeight', label: 'Ceiling Height', format: 'dimension', unit: 'ft' },
          { key: 'storageRoom', label: 'Storage Room', format: 'boolean' },
          { key: 'basement', label: 'Basement', format: 'boolean' },
        ],
      },
      {
        title: 'Location Metrics',
        fields: [
          { key: 'footfall', label: 'Est. Daily Footfall', format: 'number' },
          { key: 'nearby', label: 'Nearby Attractions', format: 'text' },
          { key: 'demographics', label: 'Target Demographics', format: 'text' },
        ],
      },
    ],
    filterSchema: [
      { key: 'size', label: 'Min Size (sq ft)', type: 'range', min: 100, max: 10000 },
      { key: 'frontage', label: 'Min Frontage (ft)', type: 'range', min: 10, max: 100 },
      { key: 'storageRoom', label: 'Storage Room', type: 'boolean' },
    ],
    useCases: ['Pop-up store', 'Retail launch', 'Seasonal shop', 'Brand activation'],
  },

  [AssetType.EVENT_VENUE]: {
    type: AssetType.EVENT_VENUE,
    label: 'Event Venue',
    labelPlural: 'Event Venues',
    icon: 'PartyPopper',
    description: 'Spaces for weddings, conferences, parties, and gatherings',
    searchPlaceholder: 'Find venues for your event',
    unitOptions: ['hour', 'day'],
    instantBookDefault: false,
    requiresEnquiry: true,
    cardSpecFields: ['capacity', 'indoor', 'outdoor', 'catering'],
    detailSpecSections: [
      {
        title: 'Capacity',
        fields: [
          { key: 'capacity', label: 'Max Capacity', format: 'number' },
          { key: 'theater', label: 'Theater Style', format: 'number' },
          { key: 'banquet', label: 'Banquet Style', format: 'number' },
          { key: 'cocktail', label: 'Cocktail Style', format: 'number' },
          { key: 'classroom', label: 'Classroom Style', format: 'number' },
        ],
      },
      {
        title: 'Spaces',
        fields: [
          { key: 'indoor', label: 'Indoor Space', format: 'boolean' },
          { key: 'outdoor', label: 'Outdoor Space', format: 'boolean' },
          { key: 'size', label: 'Total Area', format: 'area', unit: 'sq ft' },
          { key: 'stages', label: 'Stages', format: 'number' },
          { key: 'rooms', label: 'Breakout Rooms', format: 'number' },
        ],
      },
      {
        title: 'Services',
        fields: [
          { key: 'catering', label: 'In-house Catering', format: 'boolean' },
          { key: 'av', label: 'A/V Equipment', format: 'boolean' },
          { key: 'lighting', label: 'Stage Lighting', format: 'boolean' },
          { key: 'parking', label: 'Parking Available', format: 'boolean' },
          { key: 'alcohol', label: 'Alcohol License', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'capacity', label: 'Min Capacity', type: 'range', min: 10, max: 5000 },
      { key: 'indoor', label: 'Indoor', type: 'boolean' },
      { key: 'outdoor', label: 'Outdoor', type: 'boolean' },
      { key: 'catering', label: 'Catering', type: 'boolean' },
      { key: 'parking', label: 'Parking', type: 'boolean' },
    ],
    useCases: ['Wedding', 'Conference', 'Party', 'Corporate event', 'Exhibition'],
  },

  [AssetType.WAREHOUSE]: {
    type: AssetType.WAREHOUSE,
    label: 'Warehouse',
    labelPlural: 'Warehouses',
    icon: 'Warehouse',
    description: 'Storage and distribution facilities with loading infrastructure',
    searchPlaceholder: 'Find warehouse space',
    unitOptions: ['month'],
    instantBookDefault: false,
    requiresEnquiry: true,
    cardSpecFields: ['size', 'ceilingHeight', 'loadingDocks', 'climate'],
    detailSpecSections: [
      {
        title: 'Space Specifications',
        fields: [
          { key: 'size', label: 'Total Space', format: 'area', unit: 'sq ft' },
          { key: 'clearHeight', label: 'Clear Height', format: 'dimension', unit: 'ft' },
          { key: 'columnSpacing', label: 'Column Spacing', format: 'dimension', unit: 'ft' },
          { key: 'floorLoad', label: 'Floor Load Capacity', format: 'text' },
        ],
      },
      {
        title: 'Loading & Access',
        fields: [
          { key: 'loadingDocks', label: 'Loading Docks', format: 'number' },
          { key: 'driveInDoors', label: 'Drive-in Doors', format: 'number' },
          { key: 'truckCourt', label: 'Truck Court Depth', format: 'dimension', unit: 'ft' },
          { key: 'railSiding', label: 'Rail Siding', format: 'boolean' },
        ],
      },
      {
        title: 'Features',
        fields: [
          { key: 'climate', label: 'Climate Controlled', format: 'boolean' },
          { key: 'sprinkler', label: 'Sprinkler System', format: 'boolean' },
          { key: 'security', label: '24/7 Security', format: 'boolean' },
          { key: 'officeSpace', label: 'Office Space', format: 'boolean' },
          { key: 'hazmat', label: 'Hazmat Certified', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'size', label: 'Min Size (sq ft)', type: 'range', min: 1000, max: 100000 },
      { key: 'clearHeight', label: 'Min Height (ft)', type: 'range', min: 12, max: 40 },
      { key: 'loadingDocks', label: 'Min Docks', type: 'range', min: 0, max: 20 },
      { key: 'climate', label: 'Climate Controlled', type: 'boolean' },
    ],
    useCases: ['Inventory storage', 'Fulfillment center', 'Distribution', 'Manufacturing'],
  },

  [AssetType.PARKING]: {
    type: AssetType.PARKING,
    label: 'Parking',
    labelPlural: 'Parking Spaces',
    icon: 'Car',
    description: 'Secure parking spots, garages, and lots',
    searchPlaceholder: 'Find parking near destination',
    unitOptions: ['hour', 'day', 'month'],
    instantBookDefault: true,
    requiresEnquiry: false,
    cardSpecFields: ['spaces', 'covered', 'security', 'ev'],
    detailSpecSections: [
      {
        title: 'Parking Details',
        fields: [
          { key: 'spaces', label: 'Total Spaces', format: 'number' },
          { key: 'spaceType', label: 'Space Type', format: 'text' },
          { key: 'size', label: 'Space Dimensions', format: 'dimension', unit: 'ft' },
        ],
      },
      {
        title: 'Features',
        fields: [
          { key: 'covered', label: 'Covered/Roofed', format: 'boolean' },
          { key: 'gated', label: 'Gated Entry', format: 'boolean' },
          { key: 'security', label: 'Security Cameras', format: 'boolean' },
          { key: 'attendant', label: '24/7 Attendant', format: 'boolean' },
          { key: 'ev', label: 'EV Charging', format: 'boolean' },
          { key: 'handicap', label: 'Handicap Accessible', format: 'boolean' },
          { key: 'valet', label: 'Valet Service', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'covered', label: 'Covered', type: 'boolean' },
      { key: 'gated', label: 'Gated', type: 'boolean' },
      { key: 'security', label: 'Security', type: 'boolean' },
      { key: 'ev', label: 'EV Charging', type: 'boolean' },
    ],
    useCases: ['Daily commute', 'Event parking', 'Monthly rental', 'Overnight'],
  },

  [AssetType.BILLBOARD]: {
    type: AssetType.BILLBOARD,
    label: 'Billboard',
    labelPlural: 'Billboards',
    icon: 'PanelTop',
    description: 'Outdoor advertising spaces with traffic visibility data',
    searchPlaceholder: 'Find billboard locations',
    unitOptions: ['month'] as PriceUnit[],
    instantBookDefault: false,
    requiresEnquiry: true,
    cardSpecFields: ['dimensions', 'illumination', 'traffic', 'facing'],
    detailSpecSections: [
      {
        title: 'Specifications',
        fields: [
          { key: 'dimensions', label: 'Dimensions', format: 'text' },
          { key: 'size', label: 'Total Size', format: 'area', unit: 'sq ft' },
          { key: 'type', label: 'Billboard Type', format: 'text' },
          { key: 'height', label: 'Height from Ground', format: 'dimension', unit: 'ft' },
        ],
      },
      {
        title: 'Visibility',
        fields: [
          { key: 'facing', label: 'Facing Direction', format: 'text' },
          { key: 'traffic', label: 'Daily Impressions', format: 'number' },
          { key: 'speed', label: 'Traffic Speed', format: 'text' },
          { key: 'visibility', label: 'Visibility Distance', format: 'dimension', unit: 'ft' },
        ],
      },
      {
        title: 'Features',
        fields: [
          { key: 'illumination', label: 'Illuminated', format: 'boolean' },
          { key: 'digital', label: 'Digital Display', format: 'boolean' },
          { key: 'rotation', label: 'Ad Rotation', format: 'boolean' },
          { key: 'permits', label: 'Permits Included', format: 'boolean' },
          { key: 'installation', label: 'Installation Help', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'illumination', label: 'Illuminated', type: 'boolean' },
      { key: 'digital', label: 'Digital', type: 'boolean' },
      { key: 'traffic', label: 'Min Impressions/day', type: 'range', min: 1000, max: 500000 },
    ],
    useCases: ['Brand campaign', 'Product launch', 'Local advertising', 'Event promotion'],
  },

  [AssetType.LAND]: {
    type: AssetType.LAND,
    label: 'Land',
    labelPlural: 'Land Plots',
    icon: 'Mountain',
    description: 'Vacant land for events, storage, agriculture, or development',
    searchPlaceholder: 'Find land by location and size',
    unitOptions: ['day', 'week', 'month'],
    instantBookDefault: false,
    requiresEnquiry: true,
    cardSpecFields: ['size', 'zoning', 'access', 'utilities'],
    detailSpecSections: [
      {
        title: 'Plot Details',
        fields: [
          { key: 'size', label: 'Plot Size', format: 'area', unit: 'acres' },
          { key: 'zoning', label: 'Zoning Type', format: 'text' },
          { key: 'terrain', label: 'Terrain', format: 'text' },
          { key: 'frontage', label: 'Road Frontage', format: 'dimension', unit: 'ft' },
        ],
      },
      {
        title: 'Access & Infrastructure',
        fields: [
          { key: 'access', label: 'Road Access', format: 'boolean' },
          { key: 'utilities', label: 'Utilities Available', format: 'boolean' },
          { key: 'water', label: 'Water Access', format: 'boolean' },
          { key: 'electricity', label: 'Electricity', format: 'boolean' },
          { key: 'fencing', label: 'Fenced', format: 'boolean' },
          { key: 'gates', label: 'Security Gates', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'size', label: 'Min Size (acres)', type: 'range', min: 0.5, max: 100 },
      { key: 'zoning', label: 'Zoning', type: 'multiselect', options: ['Commercial', 'Agricultural', 'Industrial', 'Mixed Use'] },
      { key: 'utilities', label: 'Utilities', type: 'boolean' },
      { key: 'access', label: 'Road Access', type: 'boolean' },
    ],
    useCases: ['Event venue', 'Vehicle storage', 'Agriculture', 'Construction yard'],
  },

  [AssetType.STUDIO]: {
    type: AssetType.STUDIO,
    label: 'Studio',
    labelPlural: 'Studios',
    icon: 'Video',
    description: 'Production spaces for filming, photography, and content creation',
    searchPlaceholder: 'Find production studios',
    unitOptions: ['hour', 'day'],
    instantBookDefault: false,
    requiresEnquiry: true,
    cardSpecFields: ['size', 'ceilingHeight', 'cYC', 'greenScreen'],
    detailSpecSections: [
      {
        title: 'Studio Specs',
        fields: [
          { key: 'size', label: 'Total Area', format: 'area', unit: 'sq ft' },
          { key: 'width', label: 'Studio Width', format: 'dimension', unit: 'ft' },
          { key: 'depth', label: 'Studio Depth', format: 'dimension', unit: 'ft' },
          { key: 'ceilingHeight', label: 'Ceiling Height', format: 'dimension', unit: 'ft' },
          { key: 'cYC', label: 'Cyc Wall', format: 'boolean' },
          { key: 'greenScreen', label: 'Green Screen', format: 'boolean' },
        ],
      },
      {
        title: 'Equipment',
        fields: [
          { key: 'cameras', label: 'Cameras Available', format: 'boolean' },
          { key: 'lighting', label: 'Lighting Package', format: 'boolean' },
          { key: 'audio', label: 'Audio Equipment', format: 'boolean' },
          { key: 'teleprompter', label: 'Teleprompter', format: 'boolean' },
          { key: 'drones', label: 'Drone Allowed', format: 'boolean' },
        ],
      },
      {
        title: 'Facilities',
        fields: [
          { key: 'makeup', label: 'Makeup Room', format: 'boolean' },
          { key: 'greenRoom', label: 'Green Room', format: 'boolean' },
          { key: 'kitchen', label: 'Kitchen', format: 'boolean' },
          { key: 'shower', label: 'Shower', format: 'boolean' },
          { key: 'wifi', label: 'WiFi', format: 'boolean' },
          { key: 'ac', label: 'Climate Control', format: 'boolean' },
        ],
      },
    ],
    filterSchema: [
      { key: 'size', label: 'Min Size (sq ft)', type: 'range', min: 200, max: 10000 },
      { key: 'ceilingHeight', label: 'Min Height (ft)', type: 'range', min: 8, max: 30 },
      { key: 'cYC', label: 'Cyc Wall', type: 'boolean' },
      { key: 'greenScreen', label: 'Green Screen', type: 'boolean' },
      { key: 'lighting', label: 'Lighting Included', type: 'boolean' },
    ],
    useCases: ['Photo shoot', 'Video production', 'Podcast', 'Livestream', 'Interview'],
  },
};

export const getCategoryConfig = (type: AssetTypeValue): CategoryConfig => {
  return categoryConfigs[type];
};

export const allCategories = Object.values(categoryConfigs);

export const useCaseShortcuts = [
  { id: 'stay', label: 'Stay', icon: 'Home', types: [AssetType.HOTEL, AssetType.HOME] },
  { id: 'work', label: 'Work', icon: 'Briefcase', types: [AssetType.COWORKING] },
  { id: 'store', label: 'Store', icon: 'Store', types: [AssetType.SHOP, AssetType.WAREHOUSE] },
  { id: 'advertise', label: 'Advertise', icon: 'Megaphone', types: [AssetType.BILLBOARD] },
  { id: 'event', label: 'Event', icon: 'Calendar', types: [AssetType.EVENT_VENUE, AssetType.LAND] },
  { id: 'shoot', label: 'Shoot', icon: 'Camera', types: [AssetType.STUDIO] },
];
