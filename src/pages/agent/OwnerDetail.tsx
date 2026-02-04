import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { DataTable } from '../../components/ui/DataTable';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { EmptyState } from '../../components/ui/EmptyState';
import { 
  mockOwners, 
  mockAgentListings,
  formatDate,
  formatCurrency,
  type AgentListing
} from '../../data/mockAgentOwner';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Building2,
  Send,
  Plus,
  Eye,
  MessageSquare
} from 'lucide-react';

export function OwnerDetail() {
  const { ownerId } = useParams<{ ownerId: string }>();
  const navigate = useNavigate();
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Find owner by ID
  const owner = mockOwners.find(o => o.id === ownerId);
  
  // Get listings for this owner
  const ownerListings = mockAgentListings.filter(l => l.ownerId === ownerId);

  const handleResendInvite = async () => {
    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSending(false);
    setInviteModalOpen(false);
    alert('Invitation resent!');
  };

  const listingColumns = [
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
            <p className="text-xs text-[var(--text-secondary)]">{listing.location}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (listing: AgentListing) => (
        <span className="text-sm text-[var(--text-primary)]">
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
      key: 'created',
      header: 'Created',
      render: (listing: AgentListing) => (
        <span className="text-sm text-[var(--text-secondary)]">{formatDate(listing.createdAt)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (listing: AgentListing) => (
        <Link to={`/app/agent/listings/${listing.id}`}>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Eye className="w-4 h-4" />
          </Button>
        </Link>
      ),
    },
  ];

  if (!owner) {
    return (
      <div className="flex h-screen bg-[var(--bg-primary)]">
        <AgentSidebar className="hidden lg:flex" />
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-bold">Owner Not Found</h1>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <EmptyState
              icon="box"
              title="Owner not found"
              description="The owner you're looking for doesn't exist or has been removed."
              action={{ label: 'Back to Owners', onClick: () => navigate('/app/agent/owners') }}
            />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/app/agent/owners')}
                className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)]" />
              </button>
              <div className="flex items-center gap-3">
                {owner.avatar ? (
                  <img src={owner.avatar} alt={owner.name} className="w-12 h-12 rounded-full" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center">
                    <span className="text-xl font-medium text-[var(--text-secondary)]">
                      {owner.name[0]}
                    </span>
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-[var(--text-primary)]">{owner.name}</h1>
                    <StatusBadge 
                      status={owner.status === 'approved' ? 'connected' : owner.status} 
                    />
                  </div>
                  {owner.companyName && (
                    <p className="text-sm text-[var(--text-secondary)]">{owner.companyName}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              {owner.status === 'invited' && (
                <Button variant="secondary" onClick={() => setInviteModalOpen(true)}>
                  <Send className="w-4 h-4 mr-2" />
                  Resend Invite
                </Button>
              )}
              {owner.status === 'approved' && (
                <Link to="/app/agent/listings/new">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Listing
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Info & Listings */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[var(--text-tertiary)]" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--text-secondary)]">Email</p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{owner.email}</p>
                    </div>
                  </div>
                  {owner.phone && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] flex items-center justify-center">
                        <Phone className="w-5 h-5 text-[var(--text-tertiary)]" />
                      </div>
                      <div>
                        <p className="text-sm text-[var(--text-secondary)]">Phone</p>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{owner.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Listings */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
                <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                    Listings ({ownerListings.length})
                  </h2>
                  {owner.status === 'approved' && (
                    <Link to="/app/agent/listings/new">
                      <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Listing
                      </Button>
                    </Link>
                  )}
                </div>
                {ownerListings.length > 0 ? (
                  <DataTable
                    columns={listingColumns}
                    data={ownerListings}
                    keyExtractor={(listing) => listing.id}
                    onRowClick={(listing) => navigate(`/app/agent/listings/${listing.id}`)}
                  />
                ) : (
                  <div className="p-8">
                    <EmptyState
                      icon="box"
                      title="No listings yet"
                      description={
                        owner.status === 'approved' 
                          ? "Create your first listing for this owner"
                          : "Listings can be created once the owner accepts your invitation"
                      }
                      action={
                        owner.status === 'approved' 
                          ? { label: 'Create Listing', onClick: () => navigate('/app/agent/listings/new') }
                          : undefined
                      }
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Stats & Actions */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                <h2 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">
                  Overview
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Total Listings</span>
                    <span className="text-lg font-semibold text-[var(--text-primary)]">{owner.listingsCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Live Listings</span>
                    <span className="text-lg font-semibold text-success-600">
                      {ownerListings.filter(l => l.status === 'live').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Pending Approval</span>
                    <span className="text-lg font-semibold text-warning-600">
                      {ownerListings.filter(l => l.status === 'submitted').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Total Bookings</span>
                    <span className="text-lg font-semibold text-[var(--text-primary)]">{owner.totalBookings}</span>
                  </div>
                </div>
              </div>

              {/* Connection Status */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                <h2 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">
                  Connection
                </h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-[var(--text-secondary)]">Status</p>
                    <div className="mt-1">
                      <StatusBadge 
                        status={owner.status === 'approved' ? 'connected' : owner.status} 
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-secondary)]">Invited</p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{formatDate(owner.invitedAt)}</p>
                  </div>
                  {owner.joinedAt && (
                    <div>
                      <p className="text-sm text-[var(--text-secondary)]">Connected</p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{formatDate(owner.joinedAt)}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Pending Status Message */}
              {owner.status === 'invited' && (
                <div className="bg-warning-50 dark:bg-warning-900/20 rounded-xl border border-warning-200 dark:border-warning-800 p-5">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-warning-600 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-medium text-warning-800 dark:text-warning-400">
                        Invitation Pending
                      </h3>
                      <p className="text-sm text-warning-700 dark:text-warning-300 mt-1">
                        {owner.name} hasn't accepted your invitation yet. You can resend the invite or wait for them to respond.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Resend Invite Modal */}
      <Modal
        isOpen={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
        title="Resend Invitation"
        description={`Send a new invitation email to ${owner.name}?`}
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setInviteModalOpen(false)} disabled={isSending}>
              Cancel
            </Button>
            <Button onClick={handleResendInvite} loading={isSending}>
              <Send className="w-4 h-4 mr-2" />
              Resend Invite
            </Button>
          </div>
        }
      >
        <div className="p-4 bg-[var(--bg-secondary)] rounded-lg">
          <p className="text-sm text-[var(--text-secondary)]">
            An invitation will be sent to <strong>{owner.email}</strong>. They'll need to accept to connect with you.
          </p>
        </div>
      </Modal>
    </div>
  );
}
