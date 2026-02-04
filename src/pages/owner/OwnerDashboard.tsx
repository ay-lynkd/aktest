
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { WalletCard } from '../../components/ui/WalletCard';
import { ChartCard } from '../../components/ui/ChartCard';
import { OwnerSidebar } from '../../components/layout/OwnerSidebar';
import { MobileSidebar } from '../../components/layout/MobileSidebar';
import { Onboarding } from '../../components/ui/Onboarding';
import { useOnboarding } from '../../hooks/useOnboarding';
import { ownerOnboardingSteps } from '../../data/ownerOnboarding';
import { formatCurrency } from '../../data/mockAgentOwner';
import { DynamicAreaChart, DynamicPieChart } from '../../components/ui/DynamicCharts';
import { 
  getListingsByOwner,
  generateOwnerWallet,
} from '../../data/unifiedListings';
import { 
  Plus, 
  Building2, 
  Calendar, 
  TrendingUp, 
  ArrowRight,
  Eye,
  CheckCircle,
  Menu,
  Wallet,
  Clock
} from 'lucide-react';
import { useState, useMemo } from 'react';

export function OwnerDashboard() {
  const { user } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { isOpen, close, complete } = useOnboarding('owner-onboarding');

  // Get real data from unified listings
  const ownerId = user?.id || 'owner_001';
  const myListings = useMemo(() => getListingsByOwner(ownerId), [ownerId]);
  const { wallet, transactions } = useMemo(() => generateOwnerWallet(ownerId), [ownerId]);

  const stats = useMemo(() => [
    {
      label: 'My Listings',
      value: myListings.length.toString(),
      icon: Building2,
      trend: `${myListings.filter(l => l.managementStatus === 'live').length} live, ${myListings.filter(l => l.managementStatus === 'pending_approval').length} pending`,
    },
    {
      label: 'Total Bookings',
      value: Math.floor(myListings.reduce((sum, l) => sum + l.reviewsCount, 0) / 10).toString(),
      icon: Calendar,
      trend: '+3 this month',
    },
    {
      label: 'Pending Approvals',
      value: myListings.filter(l => l.managementStatus === 'pending_approval').length.toString(),
      icon: CheckCircle,
      trend: 'Needs action',
    },
    {
      label: 'This Month Revenue',
      value: formatCurrency(wallet.balance * 0.3),
      icon: TrendingUp,
      trend: '+8% from last month',
    },
  ], [myListings, wallet]);

  // Chart data based on actual listings
  const revenueData = useMemo(() => [
    { month: 'Jan', revenue: Math.round(wallet.lifetimeEarnings * 0.12) },
    { month: 'Feb', revenue: Math.round(wallet.lifetimeEarnings * 0.15) },
    { month: 'Mar', revenue: Math.round(wallet.lifetimeEarnings * 0.13) },
    { month: 'Apr', revenue: Math.round(wallet.lifetimeEarnings * 0.18) },
    { month: 'May', revenue: Math.round(wallet.lifetimeEarnings * 0.22) },
    { month: 'Jun', revenue: Math.round(wallet.lifetimeEarnings * 0.20) },
  ], [wallet]);

  const bookingsData = useMemo(() => [
    { name: 'Confirmed', value: myListings.filter(l => l.availability.instantBook).length, color: '#10b981' },
    { name: 'Pending', value: myListings.filter(l => !l.availability.instantBook && l.managementStatus === 'live').length, color: '#f59e0b' },
    { name: 'Draft', value: myListings.filter(l => l.managementStatus === 'draft').length, color: '#6b7280' },
  ], [myListings]);

  const recentListings = myListings.slice(0, 3);

  return (
    <>
      <Onboarding
        steps={ownerOnboardingSteps}
        isOpen={isOpen}
        onClose={close}
        onComplete={complete}
        storageKey="owner-onboarding"
      />
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <OwnerSidebar className="hidden lg:flex" />
      <MobileSidebar 
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        role="owner"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center gap-4 lg:hidden mb-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              aria-label="Open sidebar menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-semibold text-[var(--text-primary)]">Owner Portal</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Owner Dashboard</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Welcome back, {user?.name}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/app/owner/approvals">
                <Button variant="secondary">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Pending Approvals ({myListings.filter(l => l.managementStatus === 'pending_approval').length})
                </Button>
              </Link>
              <Link to="/app/owner/listings/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Listing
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

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Listings */}
            <div className="lg:col-span-2 space-y-6" data-onboarding="listings">
              {/* My Listings */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
                <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">My Listings</h2>
                  <Link to="/app/owner/listings">
                    <Button variant="ghost" size="sm">
                      View All <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
                <div className="divide-y divide-[var(--border-primary)]">
                  {recentListings.length > 0 ? (
                    recentListings.map((listing) => (
                      <div key={listing.id} className="p-4 flex items-center gap-4">
                        <div className="w-16 h-12 rounded-lg bg-[var(--bg-tertiary)] overflow-hidden flex-shrink-0">
                          {listing.images[0] ? (
                            <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" loading="lazy" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Building2 className="w-6 h-6 text-[var(--text-tertiary)]" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-[var(--text-primary)] truncate">
                            {listing.title}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {listing.location.city} • {formatCurrency(listing.price.amount)}/{listing.price.unit}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <StatusBadge status={listing.managementStatus === 'live' ? 'approved' : listing.managementStatus === 'pending_approval' ? 'pending' : listing.managementStatus === 'draft' ? 'draft' : 'approved'} />
                          <Link to={`/app/owner/listings/${listing.id}`}>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`View ${listing.title}`}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <Building2 className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-3" />
                      <h3 className="text-lg font-medium text-[var(--text-primary)] mb-1">No listings yet</h3>
                      <p className="text-sm text-[var(--text-secondary)] mb-4">Create your first property listing</p>
                      <Link to="/app/owner/listings/new">
                        <Button size="sm">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Listing
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Bookings */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
                <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recent Transactions</h2>
                  <Link to="/app/owner/wallet">
                    <Button variant="ghost" size="sm">
                      View All <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
                <div className="divide-y divide-[var(--border-primary)]">
                  {transactions.slice(0, 3).map((tx) => (
                    <div key={tx.id} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center">
                          <Wallet className="w-5 h-5 text-[var(--text-tertiary)]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">{tx.description}</p>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {new Date(tx.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-success-600">
                          +{formatCurrency(tx.amount)}
                        </span>
                        <StatusBadge status={tx.status} />
                      </div>
                    </div>
                  ))}
                  {transactions.length === 0 && (
                    <div className="p-8 text-center text-[var(--text-secondary)]">
                      No transactions yet
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Wallet, Charts & Activity */}
            <div className="space-y-6" data-onboarding="wallet">
              {/* Wallet Summary */}
              <WalletCard 
                wallet={{
                  balance: wallet.balance,
                  currency: wallet.currency,
                } as any}
                onWithdraw={() => {}}
                onViewHistory={() => {}}
              />

              {/* Revenue Trend Chart - Lazy Loaded */}
              <ChartCard title="Revenue Trend">
                <DynamicAreaChart 
                  data={revenueData}
                  dataKey="revenue"
                  xAxisKey="month"
                  color="#6366f1"
                  height={180}
                />
              </ChartCard>

              {/* Bookings Status Pie Chart - Lazy Loaded */}
              <ChartCard title="Listings by Status">
                <DynamicPieChart data={bookingsData} height={180} />
                <div className="flex justify-center gap-4 mt-2">
                  {bookingsData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-[var(--text-secondary)]">{item.name}</span>
                    </div>
                  ))}
                </div>
              </ChartCard>

              {/* Recent Activity */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {myListings.slice(0, 3).map((listing) => (
                    <div key={listing.id} className="flex items-start gap-3 text-sm">
                      <Clock className="w-4 h-4 text-[var(--text-tertiary)] mt-0.5" />
                      <div>
                        <p className="text-[var(--text-primary)]">Listing "{listing.title}" updated</p>
                        <p className="text-[var(--text-tertiary)] text-xs">{new Date(listing.updatedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    </>
  );
}
