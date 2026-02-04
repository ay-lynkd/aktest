import { Link } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Tabs, TabList, Tab, TabPanel } from '../components/ui/Tabs';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { mockBookings } from '../data/mockAssets';
import { Calendar, MapPin, ArrowRight, Download } from 'lucide-react';

export function Bookings() {
  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <Sidebar className="hidden lg:flex" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">My Bookings</h1>
            <p className="text-[var(--text-secondary)] mt-1">
              Manage your reservations and bookings
            </p>
          </div>

          <Tabs defaultTab="upcoming">
            <TabList>
              <Tab id="upcoming">Upcoming</Tab>
              <Tab id="past">Past</Tab>
              <Tab id="all">All Bookings</Tab>
            </TabList>

            <TabPanel id="upcoming">
              <BookingsList bookings={mockBookings.filter(b => ['confirmed', 'active'].includes(b.status))} />
            </TabPanel>
            <TabPanel id="past">
              <BookingsList bookings={mockBookings.filter(b => ['completed', 'cancelled'].includes(b.status))} />
            </TabPanel>
            <TabPanel id="all">
              <BookingsList bookings={mockBookings} />
            </TabPanel>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function BookingsList({ bookings }: { bookings: typeof mockBookings }) {
  if (bookings.length === 0) {
    return (
      <EmptyState
        icon="calendar"
        title="No bookings found"
        description="You don't have any bookings in this category yet."
        action={{ label: 'Browse Spaces', onClick: () => {} }}
      />
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div
          key={booking.id}
          className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-4 md:p-6"
        >
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <Link to={`/listing/${booking.asset.id}`} className="flex-shrink-0">
              <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden bg-[var(--bg-tertiary)]">
                <img
                  src={booking.asset.images[0]}
                  alt={booking.asset.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="neutral" size="sm">{booking.asset.type}</Badge>
                    <StatusBadge status={booking.status} />
                  </div>
                  <Link to={`/listing/${booking.asset.id}`}>
                    <h3 className="font-semibold text-[var(--text-primary)] hover:text-accent-600 transition-colors">
                      {booking.asset.title}
                    </h3>
                  </Link>
                  <p className="flex items-center gap-1 text-sm text-[var(--text-secondary)] mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {booking.asset.location.city}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-[var(--text-primary)]">
                    ${booking.totalPrice}
                  </p>
                  <p className="text-sm text-[var(--text-tertiary)]">
                    Total
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--text-tertiary)]" />
                  <span className="text-[var(--text-secondary)]">
                    {booking.startDate} - {booking.endDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[var(--border-primary)]">
                <Link to={`/booking/${booking.id}`}>
                  <Button variant="secondary" size="sm">
                    View Details
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4 mr-1" />
                  Receipt
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, 'default' | 'success' | 'warning' | 'error'> = {
    pending: 'warning',
    confirmed: 'default',
    active: 'success',
    completed: 'success',
    cancelled: 'error',
  };

  return (
    <Badge variant={variants[status] || 'default'} size="sm">
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}
