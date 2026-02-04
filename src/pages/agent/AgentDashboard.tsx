import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { WalletCard } from '../../components/ui/WalletCard';
import { ChartCard } from '../../components/ui/ChartCard';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { MobileSidebar } from '../../components/layout/MobileSidebar';
import { Onboarding } from '../../components/ui/Onboarding';
import { useOnboarding } from '../../hooks/useOnboarding';
import { agentOnboardingSteps } from '../../data/agentOnboarding';
import { useToast } from '../../components/ui/Toast';
import { 
  getListingsByAgent,
  generateAgentWallet,
  mockOwners,
} from '../../data/unifiedListings';
import { formatCurrency } from '../../data/mockAgentOwner';
import { Plus, Users, Building2, TrendingUp, ArrowRight, Eye, Bell, Menu } from 'lucide-react';
import { DynamicAreaChart, DynamicPieChart } from '../../components/ui/DynamicCharts';

export function AgentDashboard() {
  const { user } = useAuth();
  const { success } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications] = useState(3);
  const { isOpen: isOnboardingOpen, close: closeOnboarding, complete: completeOnboarding } = useOnboarding('agent-onboarding');

  const agentId = user?.id || 'agent_001';
  const agentListings = useMemo(() => getListingsByAgent(agentId), [agentId]);
  const { wallet } = useMemo(() => generateAgentWallet(agentId), [agentId]);

  const approvedOwners = useMemo(() => mockOwners.filter(o => o.status === 'approved'), []);

  const stats = useMemo(() => [
    {
      label: 'Connected Owners',
      value: approvedOwners.length.toString(),
      icon: Users,
      trend: '+1 this month',
    },
    {
      label: 'Active Listings',
      value: agentListings.filter(l => l.managementStatus === 'live').length.toString(),
      icon: Building2,
      trend: '+2 this month',
    },
    {
      label: 'Pending Approvals',
      value: agentListings.filter(l => l.managementStatus === 'pending_approval').length.toString(),
      icon: Building2,
      trend: 'Needs action',
    },
    {
      label: 'This Month Earnings',
      value: formatCurrency(wallet.balance * 0.4),
      icon: TrendingUp,
      trend: '+12% from last month',
    },
  ], [approvedOwners, agentListings, wallet]);

  const earningsData = useMemo(() => [
    { month: 'Jan', earnings: Math.round(wallet.lifetimeEarnings * 0.08) },
    { month: 'Feb', earnings: Math.round(wallet.lifetimeEarnings * 0.12) },
    { month: 'Mar', earnings: Math.round(wallet.lifetimeEarnings * 0.15) },
    { month: 'Apr', earnings: Math.round(wallet.lifetimeEarnings * 0.18) },
    { month: 'May', earnings: Math.round(wallet.lifetimeEarnings * 0.22) },
    { month: 'Jun', earnings: Math.round(wallet.lifetimeEarnings * 0.25) },
  ], [wallet]);

  const listingsByStatus = useMemo(() => [
    { name: 'Live', value: agentListings.filter(l => l.managementStatus === 'live').length, color: '#10b981' },
    { name: 'Draft', value: agentListings.filter(l => l.managementStatus === 'draft').length, color: '#6b7280' },
    { name: 'Pending', value: agentListings.filter(l => l.managementStatus === 'pending_approval').length, color: '#f59e0b' },
  ], [agentListings]);

  const recentListings = agentListings.slice(0, 3);
  const recentOwners = approvedOwners.slice(0, 3);

  return (
    <>
      <Onboarding
        steps={agentOnboardingSteps}
        isOpen={isOnboardingOpen}
        onClose={closeOnboarding}
        onComplete={completeOnboarding}
        storageKey="agent-onboarding"
      />
      <div className="flex h-screen bg-[var(--bg-primary)]">
        <AgentSidebar className="hidden lg:flex" />
        <MobileSidebar 
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          role="agent"
        />
        
        <div className="flex-1 flex flex-col overflow-hidden" data-onboarding="welcome">
          {/* Header */}
          <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
            <div className="flex items-center gap-4 lg:hidden mb-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <span className="font-semibold text-[var(--text-primary)]">Agent Portal</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[var(--text-primary)]">Agent Dashboard</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                  Welcome back, {user?.name}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
                  <Bell className="w-5 h-5 text-[var(--text-secondary)]" />
                  {notifications > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full" />
                  )}
                </button>
                <Link to="/app/agent/listings/new">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    New Listing
                  </Button>
                </Link>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8" data-onboarding="stats">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                    <p className="text-sm text-[var(--text-secondary)] mt-0.5">{stat.label}</p>
                    <p className="text-xs text-[var(--text-tertiary)] mt-2">{stat.trend}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8" data-onboarding="owners">
                {/* Recent Owners */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
                  <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recent Owners</h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {approvedOwners.length} connected owners
                      </p>
                    </div>
                    <Link to="/app/agent/owners">
                      <Button variant="ghost" size="sm">
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="divide-y divide-[var(--border-primary)]">
                    {recentOwners.map((owner) => (
                      <div key={owner.id} className="p-4 flex items-center justify-between hover:bg-[var(--bg-secondary)] transition-colors">
                        <div className="flex items-center gap-3">
                          {owner.avatar ? (
                            <img src={owner.avatar} alt={owner.name} className="w-10 h-10 rounded-full" />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center">
                              <span className="text-accent-600 font-semibold">{owner.name[0]}</span>
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-[var(--text-primary)]">{owner.name}</p>
                            <p className="text-sm text-[var(--text-secondary)]">{owner.companyName}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-[var(--text-primary)]">{owner.listingsCount} listings</p>
                          <p className="text-xs text-[var(--text-tertiary)]">{owner.totalBookings} bookings</p>
                        </div>
                      </div>
                    ))}
                    {recentOwners.length === 0 && (
                      <div className="p-8 text-center text-[var(--text-secondary)]">
                        No owners connected yet
                      </div>
                    )}
                  </div>
                </div>

                {/* Recent Listings */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
                  <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recent Listings</h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {agentListings.length} total listings
                      </p>
                    </div>
                    <Link to="/app/agent/listings">
                      <Button variant="ghost" size="sm">
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="divide-y divide-[var(--border-primary)]">
                    {recentListings.map((listing) => (
                      <div
                        key={listing.id}
                        className="p-4 flex items-center justify-between hover:bg-[var(--bg-secondary)] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-[var(--bg-tertiary)] overflow-hidden">
                            {listing.images[0] ? (
                              <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-[var(--text-tertiary)]" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-[var(--text-primary)]">{listing.title}</p>
                            <p className="text-sm text-[var(--text-secondary)]">{listing.location.city}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <StatusBadge status={listing.managementStatus === 'live' ? 'approved' : listing.managementStatus === 'pending_approval' ? 'pending' : listing.managementStatus === 'draft' ? 'draft' : 'approved'} />
                          <Link to={`/app/agent/listings/${listing.id}`}>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                    {recentListings.length === 0 && (
                      <div className="p-8 text-center text-[var(--text-secondary)]">
                        No listings yet. Create your first listing!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8" data-onboarding="earnings">
                <WalletCard 
                  wallet={{
                    balance: wallet.balance,
                    pendingBalance: wallet.pendingBalance,
                    currency: wallet.currency,
                  } as any}
                  onWithdraw={() => success('Withdrawal Initiated', 'Your request is being processed')}
                  onViewHistory={() => {}}
                />

                <ChartCard title="Earnings Trend">
                  <DynamicAreaChart 
                    data={earningsData}
                    dataKey="earnings"
                    xAxisKey="month"
                    color="#6366f1"
                    height={200}
                  />
                </ChartCard>

                <ChartCard title="Listings by Status">
                  <DynamicPieChart data={listingsByStatus} height={200} />
                  <div className="flex justify-center gap-4 mt-2">
                    {listingsByStatus.map((item) => (
                      <div key={item.name} className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-[var(--text-secondary)]">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </ChartCard>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
