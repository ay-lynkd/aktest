import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getAssetById } from '../data/unifiedListings';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../utils/cn';

import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import { Modal } from '../components/ui/Modal';
import { getCategoryConfig } from '../data/categoryConfig';

import { 
  MapPin, Star, Heart, Share2, Zap, ChevronLeft, Check,
  Shield
} from 'lucide-react';

export function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [showGallery, setShowGallery] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guests, setGuests] = useState(1);

  const handleBook = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/app/booking/${id}` } } });
      return;
    }
    
    if (!startDate || !endDate) {
      alert('Please select check-in and check-out dates');
      return;
    }
    
    // Navigate to booking page with dates
    navigate(`/app/booking/${id}?start=${startDate}&end=${endDate}&guests=${guests}`);
  };

  const { data: asset, isLoading, error } = useQuery({
    queryKey: ['asset', id],
    queryFn: () => getAssetById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="w-48 h-6 mb-6" />
        <Skeleton variant="image" className="h-96 rounded-2xl mb-6" />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="w-3/4 h-8" />
            <Skeleton count={3} />
          </div>
          <Skeleton variant="card" className="h-72 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !asset) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
          Space not found
        </h1>
        <Button onClick={() => navigate('/search')}>Browse Spaces</Button>
      </div>
    );
  }

  const config = getCategoryConfig(asset.type);
  

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-16 z-30 bg-[var(--bg-primary)] border-b border-[var(--border-primary)] lg:hidden">
        <div className="flex items-center gap-2 px-4 py-3">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <span className="font-medium text-[var(--text-primary)] truncate">
            {asset.title}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb & Actions */}
        <div className="hidden lg:flex items-center justify-between mb-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsSaved(!isSaved)}
            >
              <Heart className={cn('w-4 h-4 mr-2', isSaved && 'fill-current text-accent-600')} />
              Save
            </Button>
          </div>
        </div>

        {/* Title */}
        <div className="mb-6">
          <Badge variant="neutral" className="mb-2">
            {config.label}
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2">
            {asset.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-warning-500 fill-current" />
              <span className="font-medium">{asset.rating.toFixed(1)}</span>
              <span className="text-[var(--text-tertiary)]">({asset.reviewsCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-[var(--text-secondary)]">
              <MapPin className="w-4 h-4" />
              {asset.location.area}, {asset.location.city}
            </div>
            {asset.availability.instantBook && (
              <Badge variant="success" size="sm">
                <Zap className="w-3 h-3 mr-1" />
                Instant Book
              </Badge>
            )}
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-2xl overflow-hidden">
            <div 
              className="relative aspect-[4/3] md:aspect-auto cursor-pointer group"
              onClick={() => setShowGallery(true)}
            >
              <img
                src={asset.images[0]}
                alt={asset.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="hidden md:grid grid-cols-2 gap-2">
              {asset.images.slice(1, 5).map((img, i) => (
                <div 
                  key={i}
                  className="relative aspect-[4/3] cursor-pointer group overflow-hidden"
                  onClick={() => setShowGallery(true)}
                >
                  <img
                    src={img}
                    alt={`${asset.title} ${i + 2}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {i === 3 && asset.images.length > 5 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-medium">+{asset.images.length - 5} more</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Button 
            variant="secondary" 
            className="mt-4"
            onClick={() => setShowGallery(true)}
          >
            Show all photos
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Highlights */}
            <section>
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
                Highlights
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {asset.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-50 dark:bg-accent-900/30 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-accent-600" />
                    </div>
                    <span className="text-[var(--text-secondary)]">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Specs */}
            <section className="border-t border-[var(--border-primary)] pt-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
                Specifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {config.detailSpecSections.map((section) => (
                  <div key={section.title} className="bg-[var(--bg-secondary)] rounded-xl p-4">
                    <h3 className="font-medium text-[var(--text-primary)] mb-3">
                      {section.title}
                    </h3>
                    <dl className="space-y-2">
                      {section.fields.filter(f => asset.specs[f.key] !== undefined).map((field) => (
                        <div key={field.key} className="flex justify-between text-sm">
                          <dt className="text-[var(--text-tertiary)]">{field.label}</dt>
                          <dd className="text-[var(--text-primary)] font-medium">
                            {typeof asset.specs[field.key] === 'boolean' 
                              ? (asset.specs[field.key] ? 'Yes' : 'No')
                              : asset.specs[field.key]
                            }
                            {field.unit && asset.specs[field.key] !== undefined && ` ${field.unit}`}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </section>

            {/* Description */}
            <section className="border-t border-[var(--border-primary)] pt-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
                About this space
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {asset.description}
              </p>
            </section>

            {/* Rules */}
            <section className="border-t border-[var(--border-primary)] pt-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
                Rules
              </h2>
              <ul className="space-y-2">
                {asset.rules.map((rule, i) => (
                  <li key={i} className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-tertiary)]" />
                    {rule}
                  </li>
                ))}
              </ul>
            </section>

            {/* Owner */}
            <section className="border-t border-[var(--border-primary)] pt-8">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-accent-100 flex items-center justify-center text-xl font-bold text-accent-700">
                  {asset.owner.name[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    Hosted by {asset.owner.name}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    {asset.owner.verified && (
                      <span className="inline-flex items-center gap-1 text-accent-600 mr-3">
                        <Shield className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    )}
                    {asset.owner.responseTime}
                  </p>
                  {asset.owner.rating && (
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-warning-500 fill-current" />
                      <span className="font-medium">{asset.owner.rating.toFixed(1)}</span>
                      <span className="text-sm text-[var(--text-tertiary)]">
                        ({asset.owner.reviewCount} reviews)
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-36 bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-6 shadow-lg">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span className="text-3xl font-bold text-[var(--text-primary)]">
                    ${asset.price.amount}
                  </span>
                  <span className="text-[var(--text-tertiary)]">/{asset.price.unit}</span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-[var(--border-primary)] rounded-lg p-3">
                    <label className="block text-xs font-medium text-[var(--text-tertiary)] mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none cursor-pointer"
                    />
                  </div>
                  <div className="border border-[var(--border-primary)] rounded-lg p-3">
                    <label className="block text-xs font-medium text-[var(--text-tertiary)] mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      min={startDate || new Date().toISOString().split('T')[0]}
                      className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none cursor-pointer"
                    />
                  </div>
                </div>
                
                {/* Guests selector */}
                <div className="border border-[var(--border-primary)] rounded-lg p-3">
                  <label className="block text-xs font-medium text-[var(--text-tertiary)] mb-1">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none cursor-pointer"
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <Button 
                fullWidth 
                size="lg" 
                className="mb-3" 
                onClick={handleBook}
                disabled={asset.availability.instantBook ? false : false}
              >
                {asset.availability.instantBook ? 'Book Now' : 'Request to Book'}
              </Button>
              
              {!asset.availability.instantBook && (
                <p className="text-xs text-center text-[var(--text-tertiary)] mb-3">
                  Host will respond within 24 hours
                </p>
              )}

              <p className="text-center text-sm text-[var(--text-tertiary)] mb-4">
                You won't be charged yet
              </p>

              <div className="space-y-2 text-sm border-t border-[var(--border-primary)] pt-4">
                {startDate && endDate && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-secondary)]">
                        {Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))} {asset.price.unit}s
                      </span>
                      <span className="text-[var(--text-primary)]">
                        ${asset.price.amount * Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-secondary)]">Service fee</span>
                      <span className="text-[var(--text-primary)]">
                        ${Math.round(asset.price.amount * Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) * 0.1)}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-[var(--text-primary)] pt-2 border-t border-[var(--border-primary)]">
                      <span>Total</span>
                      <span>
                        ${Math.round(asset.price.amount * Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) * 1.1)}
                      </span>
                    </div>
                  </>
                )}
                {!startDate && !endDate && (
                  <p className="text-sm text-[var(--text-tertiary)] text-center">
                    Select dates to see pricing
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      <Modal
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
        size="full"
        showCloseButton
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {asset.images.map((img, i) => (
            <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src={img}
                alt={`${asset.title} ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </Modal>

      {/* Mobile Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[var(--bg-elevated)] border-t border-[var(--border-primary)] p-4 lg:hidden z-40">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-[var(--text-primary)]">
              ${asset.price.amount}
            </span>
            <span className="text-[var(--text-tertiary)]">/{asset.price.unit}</span>
          </div>
          <Button size="lg" onClick={handleBook}>
            {asset.availability.instantBook ? 'Book Now' : 'Enquire'}
          </Button>
        </div>
      </div>
    </div>
  );
}


