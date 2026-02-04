import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ListItemSkeleton } from '../components/ui/Skeleton';
import { mockBookings, mockEnquiries, mockUser } from '../data/mockAssets';
import { 
  Calendar, 
  MessageSquare, 
  Heart, 
  TrendingUp,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export function Dashboard() {
  const { data: bookings, isLoading: bookingsLoading } = useQuery({
    queryKey: ['bookings'],
    queryFn: async () => mockBookings,
  });

  const { data: enquiries, isLoading: enquiriesLoading } = useQuery({
    queryKey: ['enquiries'],
    queryFn: async () => mockEnquiries,
  });

  const activeBookings = bookings?.filter(b => ['confirmed', 'active'].includes(b.status)) || [];
  const pendingEnquiries = enquiries?.filter(e => ['open', 'negotiating'].includes(e.status)) || [];

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <Sidebar className="hidden lg:flex" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 lg:p-10">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-2">
              Welcome back, {mockUser.name.split(' ')[0]}
            </h1>
            <p className="text-lg text-[var(--text-secondary)]">
              Here's what's happening with your spaces
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatCard
              icon={Calendar}
              label="Active Bookings"
              value={activeBookings.length}
              trend="2 this month"
              color="accent"
            />
            <StatCard
              icon={MessageSquare}
              label="Pending Enquiries"
              value={pendingEnquiries.length}
              trend="Awaiting response"
              color="warning"
            />
            <StatCard
              icon={Heart}
              label="Saved Spaces"
              value={3}
              trend="View all"
              href="/saved"
              color="error"
            />
            <StatCard
              icon={TrendingUp}
              label="Total Spent"
              value="$2,650"
              trend="This year"
              color="success"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Upcoming Bookings */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                  Upcoming Bookings
                </h2>
                <Link to="/bookings">
                  <Button variant="ghost" size="sm">
                    View all
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>

              {bookingsLoading ? (
                <ListItemSkeleton count={3} />
              ) : activeBookings.length === 0 ? (
                <div className="bg-[var(--bg-secondary)] rounded-2xl p-12 text-center">
                  <Calendar className="w-16 h-16 text-[var(--text-tertiary)] mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                    No upcoming bookings
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-6">
                    Start exploring and book your next space
                  </p>
                  <Link to="/search">
                    <Button size="sm">Browse Spaces</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  {activeBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-5 hover:shadow-md hover:border-accent-500/30 transition-all duration-300"
                    >
                      <div className="flex gap-5">
                        <div className="w-28 h-28 rounded-xl bg-[var(--bg-tertiary)] flex-shrink-0 overflow-hidden shadow-sm">
                          <img
                            src={booking.asset.images[0]}
                            alt={booking.asset.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <Badge size="sm" variant="neutral" className="mb-2">
                                {booking.asset.type}
                              </Badge>
                              <h3 className="font-semibold text-[var(--text-primary)] truncate text-base">
                                {booking.asset.title}
                              </h3>
                            </div>
                            <StatusBadge status={booking.status} />
                          </div>
                          <p className="text-sm text-[var(--text-secondary)] mb-3">
                            {booking.asset.location.city}
                          </p>
                          <div className="flex items-center gap-5 text-sm">
                            <span className="flex items-center gap-2 text-[var(--text-tertiary)]">
                              <Clock className="w-4 h-4" />
                              {booking.startDate}
                            </span>
                            <span className="font-semibold text-[var(--text-primary)]">
                              ${booking.totalPrice}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pending Enquiries */}
              <div className="flex items-center justify-between pt-6">
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                  Pending Enquiries
                </h2>
                <Link to="/messages">
                  <Button variant="ghost" size="sm">
                    View all
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>

              {enquiriesLoading ? (
                <ListItemSkeleton count={2} />
              ) : pendingEnquiries.length === 0 ? (
                <div className="bg-[var(--bg-secondary)] rounded-2xl p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-success-500 mx-auto mb-3" />
                  <p className="text-[var(--text-secondary)]">
                    No pending enquiries
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {pendingEnquiries.map((enquiry) => (
                    <div
                      key={enquiry.id}
                      className="bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-5 hover:shadow-md hover:border-accent-500/30 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-warning-100 flex items-center justify-center flex-shrink-0 shadow-sm">
                          <AlertCircle className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--text-primary)] font-semibold">
                            {enquiry.asset.title}
                          </p>
                          <p className="text-sm text-[var(--text-secondary)] mt-1 truncate">
                            {enquiry.message}
                          </p>
                          <div className="flex items-center gap-4 mt-3">
                            <span className="text-xs text-[var(--text-tertiary)]">
                              {new Date(enquiry.createdAt).toLocaleDateString()}
                            </span>
                            <EnquiryStatusBadge status={enquiry.status} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                Quick Actions
              </h2>
              <div className="space-y-4">
                <QuickActionButton
                  icon={Calendar}
                  label="Find a Space"
                  description="Browse all available spaces"
                  href="/search"
                />
                <QuickActionButton
                  icon={Heart}
                  label="View Saved"
                  description="3 spaces saved"
                  href="/saved"
                />
                <QuickActionButton
                  icon={MessageSquare}
                  label="Messages"
                  description="Check your conversations"
                  href="/messages"
                />
              </div>

              {/* Profile Card */}
              <div className="bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-accent-100 flex items-center justify-center text-2xl font-bold text-accent-700 shadow-sm">
                    {mockUser.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{mockUser.name}</p>
                    <p className="text-sm text-[var(--text-tertiary)]">{mockUser.email}</p>
                  </div>
                </div>
                <div className="pt-5 border-t border-[var(--border-primary)]">
                  <div className="flex items-center gap-3 text-sm mb-5">
                    <CheckCircle className="w-5 h-5 text-success-500" />
                    <span className="text-[var(--text-secondary)]">Email verified</span>
                  </div>
                  <Link to="/profile">
                    <Button variant="secondary" fullWidth className="mt-4" size="sm">
                      Edit Profile
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper components
interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  trend: string;
  href?: string;
  color: 'accent' | 'warning' | 'error' | 'success';
}

function StatCard({ icon: Icon, label, value, trend, href, color }: StatCardProps) {
  const colorClasses = {
    accent: 'bg-accent-50 text-accent-600 dark:bg-accent-900/20',
    warning: 'bg-warning-50 text-warning-600 dark:bg-warning-900/20',
    error: 'bg-error-50 text-error-600 dark:bg-error-900/20',
    success: 'bg-success-50 text-success-600 dark:bg-success-900/20',
  };

  const content = (
    <div className="bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-6 hover:shadow-md hover:border-accent-500/30 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center shadow-sm', colorClasses[color])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-[var(--text-primary)] mb-1">{value}</p>
        <p className="text-sm text-[var(--text-secondary)] mb-2">{label}</p>
        <p className="text-xs text-[var(--text-tertiary)]">{trend}</p>
      </div>
    </div>
  );

  if (href) {
    return <Link to={href}>{content}</Link>;
  }
  return content;
}

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, 'default' | 'success' | 'warning'> = {
    pending: 'warning',
    confirmed: 'default',
    active: 'success',
    completed: 'default',
    cancelled: 'default',
  };

  return (
    <Badge variant={variants[status] || 'default'} size="sm">
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

function EnquiryStatusBadge({ status }: { status: string }) {
  const variants: Record<string, 'default' | 'warning' | 'success'> = {
    open: 'warning',
    negotiating: 'default',
    accepted: 'success',
    declined: 'default',
    expired: 'default',
  };

  return (
    <Badge variant={variants[status] || 'default'} size="sm">
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

interface QuickActionButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
  href: string;
}

function QuickActionButton({ icon: Icon, label, description, href }: QuickActionButtonProps) {
  return (
    <Link
      to={href}
      className="flex items-center gap-4 p-4 bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] hover:shadow-md hover:border-accent-500/30 transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-lg bg-[var(--bg-tertiary)] flex items-center justify-center flex-shrink-0 shadow-sm">
        <Icon className="w-5 h-5 text-[var(--text-secondary)]" />
      </div>
      <div>
        <p className="font-semibold text-[var(--text-primary)]">{label}</p>
        <p className="text-xs text-[var(--text-tertiary)]">{description}</p>
      </div>
    </Link>
  );
}

import { cn } from '../utils/cn';
