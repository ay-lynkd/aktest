import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';

import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { mockAgentListings, formatCurrency, type AgentListing } from '../../data/mockAgentOwner';
import { Plus, Search, Building2, MapPin, Eye, Pencil } from 'lucide-react';

export function AgentListings() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredListings = mockAgentListings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'draft') return matchesSearch && listing.status === 'draft';
    if (activeTab === 'pending') return matchesSearch && (listing.status === 'submitted' || listing.status === 'approved');
    if (activeTab === 'live') return matchesSearch && listing.status === 'live';
    return matchesSearch;
  });

  const columns = [
    {
      key: 'listing',
      header: 'Listing',
      render: (listing: AgentListing) => (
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
              {listing.location}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (listing: AgentListing) => (
        <span className="text-sm text-[var(--text-secondary)]">{listing.ownerName}</span>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (listing: AgentListing) => (
        <span className="text-sm font-medium text-[var(--text-primary)]">
          {formatCurrency(listing.price.amount)}/{listing.price.unit}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (listing: AgentListing) => <StatusBadge status={listing.status} />,
    },
    {
      key: 'actions',
      header: '',
      render: (listing: AgentListing) => (
        <div className="flex items-center gap-2">
          <Link to={`/app/agent/listings/${listing.id}`}>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Eye className="w-4 h-4" />
            </Button>
          </Link>
          {listing.status === 'draft' && (
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Pencil className="w-4 h-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  const tabs = [
    { id: 'all', label: 'All', count: mockAgentListings.length },
    { id: 'draft', label: 'Drafts', count: mockAgentListings.filter(l => l.status === 'draft').length },
    { id: 'pending', label: 'Pending Approval', count: mockAgentListings.filter(l => l.status === 'submitted' || l.status === 'approved').length },
    { id: 'live', label: 'Live', count: mockAgentListings.filter(l => l.status === 'live').length },
  ];

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Listings</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Manage listings on behalf of your owners
              </p>
            </div>
            <Link to="/app/agent/listings/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Listing
              </Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Tabs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex bg-[var(--bg-tertiary)] rounded-lg p-1 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 text-xs bg-[var(--bg-tertiary)] px-2 py-0.5 rounded-full">
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
            <div className="relative sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
              <Input
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Table */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
            <DataTable
              columns={columns}
              data={filteredListings}
              keyExtractor={(listing) => listing.id}
              onRowClick={(listing) => window.location.href = `/app/agent/listings/${listing.id}`}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
