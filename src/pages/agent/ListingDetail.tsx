import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { ActivityFeed } from '../../components/ui/ActivityFeed';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { EmptyState } from '../../components/ui/EmptyState';
import { 
  mockAgentListings, 
  mockOwners,
  formatCurrency, 
  formatDate
} from '../../data/mockAgentOwner';
import type { ActivityItem } from '../../components/ui/ActivityFeed';
import { 
  ArrowLeft, 
  Building2, 
  MapPin, 
  User, 
  Calendar,
  Send,
  CheckCircle,
  XCircle,
  MessageSquare,
  Edit,
  Trash2,
  ExternalLink
} from 'lucide-react';

export function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Find listing by ID
  const listing = mockAgentListings.find(l => l.id === id);
  const owner = listing ? mockOwners.find(o => o.id === listing.ownerId) : null;

  // Mock activity data
  const activities: ActivityItem[] = listing ? [
    {
      id: '1',
      type: 'listing_created',
      title: 'Listing created',
      description: `Created draft for "${listing.title}"`,
      timestamp: formatDate(listing.createdAt),
    },
    ...(listing.submittedAt ? [{
      id: '2',
      type: 'listing_submitted' as const,
      title: 'Submitted for approval',
      description: `Sent to ${listing.ownerName} for review`,
      timestamp: formatDate(listing.submittedAt),
    }] : []),
    ...(listing.approvedAt ? [{
      id: '3',
      type: 'listing_approved' as const,
      title: 'Listing approved',
      description: `${listing.ownerName} approved the listing`,
      timestamp: formatDate(listing.approvedAt),
    }] : []),
  ] : [];

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitModalOpen(false);
    alert('Listing submitted for approval!');
  };

  const handleDelete = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsSubmitting(false);
    setDeleteModalOpen(false);
    navigate('/app/agent/listings');
  };

  if (!listing) {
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
              <h1 className="text-xl font-bold">Listing Not Found</h1>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <EmptyState
              icon="box"
              title="Listing not found"
              description="The listing you're looking for doesn't exist or has been removed."
              action={{ label: 'Back to Listings', onClick: () => navigate('/app/agent/listings') }}
            />
          </main>
        </div>
      </div>
    );
  }

  const getStatusActions = () => {
    switch (listing.status) {
      case 'draft':
        return (
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setDeleteModalOpen(true)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <Link to={`/app/agent/listings/${listing.id}/edit`}>
              <Button variant="secondary">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </Link>
            <Button onClick={() => setSubmitModalOpen(true)}>
              <Send className="w-4 h-4 mr-2" />
              Submit for Approval
            </Button>
          </div>
        );
      case 'submitted':
        return (
          <div className="flex gap-3">
            <Button variant="secondary" disabled>
              <MessageSquare className="w-4 h-4 mr-2" />
              Pending Approval
            </Button>
          </div>
        );
      case 'approved':
      case 'live':
        return (
          <div className="flex gap-3">
            <Link to={`/listing/${listing.id}`} target="_blank">
              <Button variant="secondary">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Public Page
              </Button>
            </Link>
            <Button variant="secondary">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/app/agent/listings')}
                className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)]" />
              </button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-[var(--text-primary)]">{listing.title}</h1>
                  <StatusBadge status={listing.status} />
                </div>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                  Created on {formatDate(listing.createdAt)}
                </p>
              </div>
            </div>
            {getStatusActions()}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Images */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
                {listing.images[0] ? (
                  <div className="aspect-video">
                    <img 
                      src={listing.images[0]} 
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-[var(--bg-tertiary)] flex items-center justify-center">
                    <Building2 className="w-16 h-16 text-[var(--text-tertiary)]" />
                  </div>
                )}
                {listing.images.length > 1 && (
                  <div className="flex gap-2 p-4 overflow-x-auto">
                    {listing.images.map((img, idx) => (
                      <img 
                        key={idx}
                        src={img} 
                        alt={`${listing.title} ${idx + 1}`}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Listing Details</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-[var(--text-secondary)] mb-1">Property Type</p>
                    <p className="font-medium text-[var(--text-primary)]">{listing.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-secondary)] mb-1">Price</p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {formatCurrency(listing.price.amount)}/{listing.price.unit}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-[var(--text-secondary)] mb-1">Location</p>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[var(--text-tertiary)]" />
                      <p className="font-medium text-[var(--text-primary)]">{listing.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activity Feed */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Activity History</h2>
                <ActivityFeed activities={activities} />
              </div>
            </div>

            {/* Right Column - Owner & Actions */}
            <div className="space-y-6">
              {/* Owner Card */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                <h2 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">Owner</h2>
                {owner ? (
                  <div className="flex items-center gap-3">
                    {owner.avatar ? (
                      <img src={owner.avatar} alt={owner.name} className="w-12 h-12 rounded-full" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center">
                        <User className="w-6 h-6 text-[var(--text-tertiary)]" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--text-primary)] truncate">{owner.name}</p>
                      <p className="text-sm text-[var(--text-secondary)] truncate">{owner.email}</p>
                      <StatusBadge 
                        status={owner.status === 'approved' ? 'connected' : owner.status} 
                        size="sm"
                        className="mt-2"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[var(--text-secondary)]">Owner information not available</p>
                )}
                <Link to={`/app/agent/owners/${listing.ownerId}`}>
                  <Button variant="secondary" fullWidth className="mt-4">
                    View Owner Profile
                  </Button>
                </Link>
              </div>

              {/* Status Info */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                <h2 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">Status</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[var(--text-tertiary)]" />
                    <div>
                      <p className="text-sm text-[var(--text-secondary)]">Created</p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{formatDate(listing.createdAt)}</p>
                    </div>
                  </div>
                  {listing.submittedAt && (
                    <div className="flex items-center gap-3">
                      <Send className="w-5 h-5 text-[var(--text-tertiary)]" />
                      <div>
                        <p className="text-sm text-[var(--text-secondary)]">Submitted</p>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{formatDate(listing.submittedAt)}</p>
                      </div>
                    </div>
                  )}
                  {listing.approvedAt && (
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success-600" />
                      <div>
                        <p className="text-sm text-[var(--text-secondary)]">Approved</p>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{formatDate(listing.approvedAt)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Change Requests */}
              {listing.changeRequests && listing.changeRequests.length > 0 && (
                <div className="bg-warning-50 dark:bg-warning-900/20 rounded-xl border border-warning-200 dark:border-warning-800 p-5">
                  <h2 className="text-sm font-semibold text-warning-700 dark:text-warning-400 uppercase tracking-wider mb-4">
                    Change Requests
                  </h2>
                  <ul className="space-y-2">
                    {listing.changeRequests.map((request, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-warning-800 dark:text-warning-300">
                        <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        {request}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Submit Modal */}
      <Modal
        isOpen={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        title="Submit for Approval"
        description={`This will send "${listing.title}" to ${listing.ownerName} for review.`}
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setSubmitModalOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} loading={isSubmitting}>
              <Send className="w-4 h-4 mr-2" />
              Submit
            </Button>
          </div>
        }
      >
        <div className="p-4 bg-[var(--bg-secondary)] rounded-lg">
          <p className="text-sm text-[var(--text-secondary)]">
            The owner will be notified and can approve, reject, or request changes to this listing.
          </p>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Listing"
        description="Are you sure you want to delete this listing? This action cannot be undone."
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete} loading={isSubmitting}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        }
      >
        <div className="flex items-center gap-3 p-4 bg-error-50 dark:bg-error-900/20 rounded-lg">
          <XCircle className="w-5 h-5 text-error-600" />
          <p className="text-sm text-error-700 dark:text-error-400">
            This will permanently remove "{listing.title}" from your listings.
          </p>
        </div>
      </Modal>
    </div>
  );
}
