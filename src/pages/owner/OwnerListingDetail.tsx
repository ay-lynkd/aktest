import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { OwnerSidebar } from '../../components/layout/OwnerSidebar';
import { MobileSidebar } from '../../components/layout/MobileSidebar';
import { useToast } from '../../components/ui/Toast';
import { 
  getListingById,
} from '../../data/unifiedListings';
import { formatCurrency } from '../../data/mockAgentOwner';
import { 
  ArrowLeft, 
  Pencil, 
  Play, 
  Pause, 
  Trash2, 
  Building2, 
  MapPin,
  Eye,
  Calendar,
  DollarSign,
  User,
  CheckCircle,
  Menu,
  Image as ImageIcon,
  Bed,
  Bath,
  Maximize,
  Wifi,
  Car,
  Wind,
  Droplets
} from 'lucide-react';

export function OwnerListingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [, setSelectedImageIndex] = useState(0);

  const listing = id ? getListingById(id) : undefined;

  if (!listing) {
    return (
      <div className="flex h-screen bg-[var(--bg-primary)]">
        <OwnerSidebar className="hidden lg:flex" />
        <div className="flex-1 flex items-center justify-center">
          <EmptyState />
        </div>
      </div>
    );
  }

  const handleStatusChange = (newStatus: any) => {
    success('Status Updated', `Listing is now ${newStatus}`);
  };

  const handleDelete = () => {
    success('Listing Deleted', 'The listing has been permanently removed');
    setDeleteModalOpen(false);
    navigate('/app/owner/listings');
  };

  const getStatusActions = () => {
    switch (listing.managementStatus) {
      case 'draft':
        return (
          <>
            <Button variant="secondary" onClick={() => handleStatusChange('pending_approval')}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Submit for Approval
            </Button>
            <Button variant="secondary">
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </>
        );
      case 'live':
        return (
          <>
            <Button variant="secondary" onClick={() => handleStatusChange('paused')}>
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
            <Link to={`/listing/${listing.id}`} target="_blank">
              <Button variant="secondary">
                <Eye className="w-4 h-4 mr-2" />
                View Public
              </Button>
            </Link>
          </>
        );
      case 'paused':
        return (
          <>
            <Button onClick={() => handleStatusChange('live')}>
              <Play className="w-4 h-4 mr-2" />
              Resume
            </Button>
            <Button variant="secondary">
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </>
        );
      default:
        return (
          <Button variant="secondary">
            <Pencil className="w-4 h-4 mr-2" />
            Edit
          </Button>
        );
    }
  };

  const getAmenityIcon = (key: string) => {
    switch (key) {
      case 'wifi': return <Wifi className="w-4 h-4" />;
      case 'parking': return <Car className="w-4 h-4" />;
      case 'ac': return <Wind className="w-4 h-4" />;
      case 'washer': return <Droplets className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  return (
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
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-semibold text-[var(--text-primary)]">Listing Details</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/app/owner/listings">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">{listing.title}</h1>
                <p className="text-sm text-[var(--text-secondary)]">
                  <MapPin className="w-3.5 h-3.5 inline mr-1" />
                  {listing.location.address}, {listing.location.city}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {getStatusActions()}
              <Button 
                variant="danger" 
                size="sm"
                onClick={() => setDeleteModalOpen(true)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">
            {/* Status Banner */}
            <div className="flex items-center justify-between bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border-primary)] mb-6">
              <div className="flex items-center gap-3">
                <StatusBadge status={(listing.managementStatus === 'live' ? 'live' : listing.managementStatus === 'pending_approval' ? 'pending' : listing.managementStatus === 'draft' ? 'draft' : 'approved') as any} />
                <span className="text-sm text-[var(--text-secondary)]">
                  {listing.managementStatus === 'live' && 'This listing is visible to the public'}
                  {listing.managementStatus === 'draft' && 'This listing is not yet submitted'}
                  {listing.managementStatus === 'pending_approval' && 'Awaiting approval'}
                  {listing.managementStatus === 'paused' && 'This listing is temporarily hidden'}
                </span>
              </div>
              <span className="text-sm text-[var(--text-tertiary)]">
                Last updated: {new Date(listing.updatedAt).toLocaleDateString()}
              </span>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Images */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
                  <div className="grid grid-cols-2 gap-1">
                    {listing.images.slice(0, 4).map((img, i) => (
                      <div 
                        key={i}
                        className="relative aspect-[4/3] cursor-pointer group"
                        onClick={() => {
                          setSelectedImageIndex(i);
                          setGalleryOpen(true);
                        }}
                      >
                        <img
                          src={img}
                          alt={`${listing.title} ${i + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {i === 3 && listing.images.length > 4 && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-medium">+{listing.images.length - 4} more</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-[var(--border-primary)]">
                    <Button 
                      variant="secondary" 
                      fullWidth
                      onClick={() => setGalleryOpen(true)}
                    >
                      <ImageIcon className="w-4 h-4 mr-2" />
                      View All Photos
                    </Button>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3">Description</h2>
                  <p className="text-[var(--text-secondary)] whitespace-pre-line">
                    {listing.description}
                  </p>
                </div>

                {/* Specs */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Property Details</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {listing.specs.bedrooms !== undefined && (
                      <div className="flex items-center gap-3 p-3 bg-[var(--bg-secondary)] rounded-lg">
                        <Bed className="w-5 h-5 text-accent-600" />
                        <div>
                          <p className="text-xs text-[var(--text-tertiary)]">Bedrooms</p>
                          <p className="font-medium text-[var(--text-primary)]">{listing.specs.bedrooms}</p>
                        </div>
                      </div>
                    )}
                    {listing.specs.bathrooms !== undefined && (
                      <div className="flex items-center gap-3 p-3 bg-[var(--bg-secondary)] rounded-lg">
                        <Bath className="w-5 h-5 text-accent-600" />
                        <div>
                          <p className="text-xs text-[var(--text-tertiary)]">Bathrooms</p>
                          <p className="font-medium text-[var(--text-primary)]">{listing.specs.bathrooms}</p>
                        </div>
                      </div>
                    )}
                    {listing.specs.size !== undefined && (
                      <div className="flex items-center gap-3 p-3 bg-[var(--bg-secondary)] rounded-lg">
                        <Maximize className="w-5 h-5 text-accent-600" />
                        <div>
                          <p className="text-xs text-[var(--text-tertiary)]">Size</p>
                          <p className="font-medium text-[var(--text-primary)]">{listing.specs.size} sqft</p>
                        </div>
                      </div>
                    )}
                    {listing.specs.guests !== undefined && (
                      <div className="flex items-center gap-3 p-3 bg-[var(--bg-secondary)] rounded-lg">
                        <User className="w-5 h-5 text-accent-600" />
                        <div>
                          <p className="text-xs text-[var(--text-tertiary)]">Guests</p>
                          <p className="font-medium text-[var(--text-primary)]">{listing.specs.guests}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Amenities */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.entries(listing.specs)
                      .filter(([key, value]) => value === true && ['wifi', 'parking', 'ac', 'heating', 'washer', 'dryer', 'kitchen', 'gym', 'pool', 'spa', 'restaurant', 'concierge', 'coffee', 'printing', 'lockers', 'events', '24_7', 'securitySystem', 'climateControl'].includes(key))
                      .map(([key]) => (
                        <div key={key} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                          {getAmenityIcon(key)}
                          <span className="capitalize">{key.replace(/_/g, ' ')}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Rules */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3">Rules</h2>
                  <ul className="space-y-2">
                    {listing.rules.map((rule, i) => (
                      <li key={i} className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-tertiary)]" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Price Card */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Pricing</h2>
                  <div className="text-center py-4">
                    <span className="text-4xl font-bold text-[var(--text-primary)]">
                      {formatCurrency(listing.price.amount)}
                    </span>
                    <span className="text-[var(--text-tertiary)]">/{listing.price.unit}</span>
                  </div>
                  <div className="space-y-2 pt-4 border-t border-[var(--border-primary)]">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Cleaning fee</span>
                      <span className="text-[var(--text-primary)]">{formatCurrency(50)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Service fee</span>
                      <span className="text-[var(--text-primary)]">{formatCurrency(listing.price.amount * 0.1)}</span>
                    </div>
                  </div>
                </div>

                {/* Agent Info */}
                {listing.agentId && (
                  <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                    <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Managed By</h2>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                        <User className="w-6 h-6 text-accent-600" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--text-primary)]">Your Agent</p>
                        <p className="text-sm text-[var(--text-secondary)]">Commission: {listing.commissionRate}%</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Stats */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Performance</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">Views</span>
                      </div>
                      <span className="font-medium">{listing.reviewsCount * 12}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Bookings</span>
                      </div>
                      <span className="font-medium">{Math.floor(listing.reviewsCount / 10)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-sm">Revenue</span>
                      </div>
                      <span className="font-medium">{formatCurrency(listing.price.amount * Math.floor(listing.reviewsCount / 10))}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Gallery Modal */}
      <Modal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        size="xl"
        title="Photos"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {listing.images.map((img, i) => (
            <div 
              key={i}
              className="aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
              onClick={() => setSelectedImageIndex(i)}
            >
              <img
                src={img}
                alt={`${listing.title} ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Listing"
        description="This action cannot be undone. This listing will be permanently removed."
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        }
      >
        <div className="py-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Are you sure you want to delete <strong>{listing.title}</strong>? This action cannot be undone.
          </p>
        </div>
      </Modal>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center">
      <Building2 className="w-16 h-16 text-[var(--text-tertiary)] mx-auto mb-4" />
      <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">Listing not found</h2>
      <p className="text-[var(--text-secondary)] mb-4">The listing you're looking for doesn't exist.</p>
      <Link to="/app/owner/listings">
        <Button>Back to Listings</Button>
      </Link>
    </div>
  );
}
