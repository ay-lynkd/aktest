import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { getCategoryConfig } from '../../data/categoryConfig';
import type { Asset } from '../../types';
import { 
  MapPin, 
  Star, 
  Heart, 
  Zap, 
  X,
  Check,
  Calendar,
  Maximize2
} from 'lucide-react';

interface QuickViewModalProps {
  asset: Asset | null;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (asset: Asset) => void;
  isSaved?: boolean;
}

export function QuickViewModal({ asset, isOpen, onClose, onSave, isSaved = false }: QuickViewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!asset) return null;

  const config = getCategoryConfig(asset.type);
  const currentImage = asset.images[currentImageIndex] || asset.images[0];

  const handleSave = () => {
    onSave?.(asset);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % asset.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + asset.images.length) % asset.images.length);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      showCloseButton={false}
      className="overflow-hidden"
    >
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image Section */}
        <div className="relative aspect-[4/3] md:aspect-auto bg-[var(--bg-tertiary)]">
          <img
            src={currentImage}
            alt={asset.title}
            className="w-full h-full object-cover"
          />
          
          {/* Image Navigation */}
          {asset.images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                ←
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                →
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {asset.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentImageIndex(i);
                    }}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <Badge variant="neutral" size="sm" className="shadow-sm backdrop-blur-sm bg-white/90">
              {config.label}
            </Badge>
            {asset.availability.instantBook && (
              <Badge size="sm" variant="success" className="shadow-sm">
                <Zap className="w-3 h-3 mr-1" />
                Instant
              </Badge>
            )}
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 ${
              isSaved 
                ? 'bg-accent-600 text-white shadow-lg' 
                : 'bg-black/40 text-white hover:bg-black/60'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved && 'fill-current'}`} />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/50 text-white text-xs">
            {currentImageIndex + 1} / {asset.images.length}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 flex flex-col h-full max-h-[600px] overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-1">
                {asset.title}
              </h2>
              <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)]">
                <MapPin className="w-4 h-4" />
                {asset.location.area}, {asset.location.city}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
            >
              <X className="w-5 h-5 text-[var(--text-tertiary)]" />
            </button>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-warning-500 fill-current" />
              <span className="font-medium">{asset.rating.toFixed(1)}</span>
              <span className="text-sm text-[var(--text-tertiary)]">({asset.reviewsCount} reviews)</span>
            </div>
            {asset.owner.verified && (
              <Badge variant="success" size="sm">
                <Check className="w-3 h-3 mr-1" />
                Verified Host
              </Badge>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-[var(--border-primary)]">
            <span className="text-3xl font-bold text-[var(--text-primary)]">
              ${asset.price.amount}
            </span>
            <span className="text-[var(--text-tertiary)]">/{asset.price.unit}</span>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {config.cardSpecFields.slice(0, 4).map((key) => {
              const value = asset.specs[key];
              if (value === undefined) return null;
              return (
                <div key={key} className="flex items-center gap-2 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center">
                    <span className="text-[var(--text-tertiary)] text-xs">✓</span>
                  </div>
                  <span className="text-[var(--text-secondary)]">
                    {typeof value === 'boolean' 
                      ? (value ? key.replace(/([A-Z])/g, ' $1').trim() : null)
                      : `${key.replace(/([A-Z])/g, ' $1').trim()}: ${value}`
                    }
                  </span>
                </div>
              );
            })}
          </div>

          {/* Highlights */}
          <div className="mb-6">
            <h3 className="font-medium text-[var(--text-primary)] mb-2">Highlights</h3>
            <ul className="space-y-1.5">
              {asset.highlights.slice(0, 3).map((highlight, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <Check className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-3 mb-6 p-3 bg-[var(--bg-secondary)] rounded-lg">
            <Calendar className="w-5 h-5 text-[var(--text-tertiary)]" />
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Check availability</p>
              <p className="text-xs text-[var(--text-secondary)]">
                {asset.availability.instantBook 
                  ? 'Instant confirmation available' 
                  : 'Response within 24 hours'}
              </p>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-auto pt-4 border-t border-[var(--border-primary)] space-y-3">
            <Link to={`/listing/${asset.id}`} onClick={onClose}>
              <Button fullWidth size="lg">
                <Maximize2 className="w-4 h-4 mr-2" />
                View Full Details
              </Button>
            </Link>
            <Link to={`/app/booking/${asset.id}`} onClick={onClose}>
              <Button variant="secondary" fullWidth>
                <Calendar className="w-4 h-4 mr-2" />
                Check Availability
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
