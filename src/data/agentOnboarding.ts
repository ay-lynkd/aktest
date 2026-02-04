export const agentOnboardingSteps = [
  {
    id: 'welcome',
    title: 'Welcome to Agent Portal',
    description: 'Manage listings for owners and track your commissions all in one place.',
    target: '[data-onboarding="welcome"]',
    placement: 'bottom' as const,
  },
  {
    id: 'owners',
    title: 'Manage Owners',
    description: 'Connect with property owners and manage their listings.',
    target: '[data-onboarding="owners"]',
    placement: 'right' as const,
  },
  {
    id: 'stats',
    title: 'Your Dashboard',
    description: 'Get a quick overview of your listings, owners, and earnings.',
    target: '[data-onboarding="stats"]',
    placement: 'bottom' as const,
  },
  {
    id: 'earnings',
    title: 'Track Earnings',
    description: 'View your commission earnings and manage payouts.',
    target: '[data-onboarding="earnings"]',
    placement: 'left' as const,
  },
];
