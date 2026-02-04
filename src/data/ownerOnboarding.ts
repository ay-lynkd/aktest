export const ownerOnboardingSteps = [
  {
    id: 'welcome',
    title: 'Welcome to Owner Portal',
    description: 'Manage your properties, track bookings, and monitor your earnings all in one place.',
    target: '[data-onboarding="header"]',
    placement: 'bottom' as const,
  },
  {
    id: 'dashboard',
    title: 'Your Dashboard',
    description: 'Get a quick overview of your listings, bookings, and revenue performance.',
    target: '[data-onboarding="stats"]',
    placement: 'bottom' as const,
  },
  {
    id: 'listings',
    title: 'Manage Listings',
    description: 'Add new properties, edit existing listings, and track their performance.',
    target: '[data-onboarding="listings"]',
    placement: 'right' as const,
  },
  {
    id: 'approvals',
    title: 'Review Approvals',
    description: 'Approve or reject listing submissions from your agents.',
    target: '[data-onboarding="approvals"]',
    placement: 'left' as const,
  },
  {
    id: 'wallet',
    title: 'Track Earnings',
    description: 'View your revenue, manage payouts, and download financial statements.',
    target: '[data-onboarding="wallet"]',
    placement: 'left' as const,
  },
];
