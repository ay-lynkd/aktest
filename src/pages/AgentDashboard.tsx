import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Building2, Plus, Eye, MessageSquare, DollarSign, Settings, LogOut } from 'lucide-react';

export function AgentDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'listings' | 'analytics'>('overview');

  const handleLogout = () => {
    logout();
  };

  // Mock data
  const stats = [
    {
      label: 'Active Listings',
      value: '12',
      icon: Building2,
      color: 'accent',
      trend: '+2 this month',
    },
    {
      label: 'Total Views',
      value: '1.2K',
      icon: Eye,
      color: 'info',
      trend: '+15% from last month',
    },
    {
      label: 'Pending Inquiries',
      value: '8',
      icon: MessageSquare,
      color: 'warning',
      trend: '3 responded',
    },
    {
      label: 'Total Earnings',
      value: '$8,450',
      icon: DollarSign,
      color: 'success',
      trend: '+22% growth',
    },
  ];

  const listings = [
    {
      id: 1,
      title: 'Modern Office Space Downtown',
      location: 'San Francisco, CA',
      price: '$3,500/month',
      views: 342,
      inquiries: 5,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1497366216548-495b6b4f3182?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      title: 'Warehouse Space Industrial',
      location: 'Oakland, CA',
      price: '$2,200/month',
      views: 128,
      inquiries: 2,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      title: 'Retail Store Front',
      location: 'Berkeley, CA',
      price: '$1,800/month',
      views: 89,
      inquiries: 1,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&h=300&fit=crop',
    },
  ];

  const recentInquiries = [
    {
      id: 1,
      name: 'Alex Johnson',
      property: 'Modern Office Space Downtown',
      message: 'Interested in viewing the space next week',
      date: '2 hours ago',
      status: 'New',
    },
    {
      id: 2,
      name: 'Maria Garcia',
      property: 'Warehouse Space Industrial',
      message: 'Can you provide more details about parking?',
      date: '4 hours ago',
      status: 'Replied',
    },
    {
      id: 3,
      name: 'Chen Wei',
      property: 'Modern Office Space Downtown',
      message: 'What is the earliest move-in date available?',
      date: '1 day ago',
      status: 'New',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <div className="border-b border-[var(--border-primary)] sticky top-16 z-40 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[var(--text-primary)]">Agent Dashboard</h1>
              <p className="text-[var(--text-secondary)] mt-1">
                Welcome back, {user?.company?.name || user?.name}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-error-600 hover:bg-error-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClass = {
              accent: 'bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400',
              info: 'bg-info-100 text-info-600 dark:bg-info-900/30 dark:text-info-400',
              warning: 'bg-warning-100 text-warning-600 dark:bg-warning-900/30 dark:text-warning-400',
              success: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
            }[stat.color];

            return (
              <div
                key={index}
                className="bg-[var(--bg-secondary)] rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[var(--text-secondary)] text-sm font-medium mb-1">
                      {stat.label}
                    </p>
                    <div className="text-3xl font-bold text-[var(--text-primary)]">
                      {stat.value}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${colorClass}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <p className="text-xs text-[var(--text-tertiary)]">{stat.trend}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-[var(--border-primary)]">
          {['overview', 'listings', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-3 px-4 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab
                  ? 'text-accent-600 border-accent-600'
                  : 'text-[var(--text-tertiary)] border-transparent hover:text-[var(--text-secondary)]'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Listings Section */}
        {(activeTab === 'overview' || activeTab === 'listings') && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">Your Listings</h2>
                <p className="text-[var(--text-secondary)] text-sm mt-1">
                  Manage and monitor your active properties
                </p>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Listing
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-[var(--bg-secondary)] rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 bg-gray-200 overflow-hidden group">
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="success" size="sm">
                        {listing.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-[var(--text-primary)] mb-1">
                      {listing.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mb-4">
                      {listing.location}
                    </p>
                    <div className="flex items-center justify-between mb-4 py-3 border-y border-[var(--border-primary)]">
                      <div className="text-xs text-[var(--text-tertiary)]">
                        <div className="text-lg font-bold text-[var(--text-primary)]">
                          {listing.views}
                        </div>
                        <div>Views</div>
                      </div>
                      <div className="text-xs text-[var(--text-tertiary)]">
                        <div className="text-lg font-bold text-[var(--text-primary)]">
                          {listing.inquiries}
                        </div>
                        <div>Inquiries</div>
                      </div>
                      <div className="text-xs text-[var(--text-tertiary)]">
                        <div className="font-bold text-accent-600">{listing.price}</div>
                        <div>Price</div>
                      </div>
                    </div>
                    <Button variant="secondary" fullWidth size="sm">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Section */}
        {(activeTab === 'overview' || activeTab === 'analytics') && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Recent Inquiries</h2>
              <p className="text-[var(--text-secondary)] text-sm">
                Manage all incoming messages and inquiries from potential renters
              </p>
            </div>

            <div className="space-y-3">
              {recentInquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="bg-[var(--bg-secondary)] rounded-lg p-5 border border-[var(--border-primary)] hover:border-accent-300 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)]">{inquiry.name}</h3>
                      <p className="text-sm text-[var(--text-secondary)]">{inquiry.property}</p>
                    </div>
                    <Badge
                      variant={inquiry.status === 'New' ? 'warning' : 'info'}
                      size="sm"
                    >
                      {inquiry.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-3">{inquiry.message}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-tertiary)]">{inquiry.date}</span>
                    <Button size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      Reply
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
