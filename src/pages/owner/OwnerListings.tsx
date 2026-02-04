import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { OwnerSidebar } from '../../components/layout/OwnerSidebar';
import { MobileSidebar } from '../../components/layout/MobileSidebar';
import { EmptyState } from '../../components/ui/EmptyState';
import { 
  getListingsByOwner,
} from '../../data/unifiedListings';
import { formatCurrency } from '../../data/mockAgentOwner';
import { Plus, Search, Building2, MapPin, Eye, Pencil, Menu } from 'lucide-react';

export function OwnerListings() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const ownerId = user?.id || 'owner_001';
  const myListings = useMemo(() => getListingsByOwner(ownerId), [ownerId]);

  const filteredListings = useMemo(() => {
    return myListings.filter(listing => {
      const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           listing.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           listing.location.area.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || listing.managementStatus === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [myListings, searchQuery, statusFilter]);

  const columns = [
    {
      key: 'listing',
      header: 'Listing',
      render: (listing: any) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-10 rounded-lg bg-[var(--bg-tertiary)] overflow-hidden flex-shrink-0">
            {listing.images[0] ? (
              <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Building2 className="w-5 h-5 text-[var(--text-tertiary)]" />
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">{listing.title}</p>
            <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
              <MapPin className="w-3 h-3" />
              {listing.location.city}, {listing.location.area}
            </div>
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'type',
      header: 'Type',
      render: (listing: any) => (
        <span className="text-sm text-[var(--text-secondary)]">{listing.type}</span>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (listing: any) => (
        <span className="text-sm font-medium text-[var(--text-primary)]">
          {formatCurrency(listing.price.amount)}/{listing.price.unit}
        </span>
      ),
      sortable: true,
    },
    {
      key: 'status',
      header: 'Status',
      render: (listing: any) => (
        <StatusBadge status={listing.managementStatus === 'live' ? 'live' : listing.managementStatus} />
      ),
    },
    {
      key: 'bookings',
      header: 'Bookings',
      render: (listing: any) => (
        <span className="text-sm text-[var(--text-secondary)]">
          {Math.floor(listing.reviewsCount / 10)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (listing: any) => (
        <div className="flex items-center gap-2">
          <Link to={`/app/owner/listings/${listing.id}`}>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Eye className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Pencil className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  const stats = useMemo(() => [
    { label: 'Total', value: myListings.length },
    { label: 'Live', value: myListings.filter(l => l.managementStatus === 'live').length },
    { label: 'Pending', value: myListings.filter(l => l.managementStatus === 'pending_approval').length },
    { label: 'Drafts', value: myListings.filter(l => l.managementStatus === 'draft').length },
  ], [myListings]);

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <OwnerSidebar className="hidden lg:flex" />
      <MobileSidebar 
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        role="owner"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center gap-4 lg:hidden mb-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-semibold text-[var(--text-primary)]">My Listings</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">My Listings</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Manage your property listings
              </p>
            </div>
            <Link to="/app/owner/listings/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Listing
              </Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
              <Input
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="pending_approval">Pending Approval</option>
              <option value="live">Live</option>
              <option value="paused">Paused</option>
            </select>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border-primary)]">
                <p className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                <p className="text-sm text-[var(--text-secondary)]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
            {filteredListings.length > 0 ? (
              <DataTable
                columns={columns}
                data={filteredListings}
                keyExtractor={(listing) => listing.id}
                pagination={{ pageSize: 5, showSizeChanger: true }}
              />
            ) : (
              <EmptyState
                icon="search"
                title={searchQuery ? "No listings found" : "No listings yet"}
                description={searchQuery 
                  ? "Try adjusting your search or filters" 
                  : "Create your first property listing to get started"}
                action={!searchQuery ? {
                  label: 'Add Listing',
                  onClick: () => window.location.href = '/app/owner/listings/new'
                } : undefined}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
