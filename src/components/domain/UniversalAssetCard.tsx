import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';
import { getCategoryConfig } from '../../data/categoryConfig';
import type { Asset } from '../../types';
import { MapPin, Star, Heart, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface UniversalAssetCardProps {
  asset: Asset;
  variant?: 'grid' | 'list' | 'compact';
  onQuickView?: (asset: Asset) => void;
  onSave?: (asset: Asset) => void;
  isSaved?: boolean;
  className?: string;
}

export function UniversalAssetCard({
  asset,
  variant = 'grid',
  onQuickView,
  onSave,
  isSaved = false,
  className,
}: UniversalAssetCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const config = getCategoryConfig(asset.type);
  
  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSave?.(asset);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(asset);
  };

  const formatPrice = (price: Asset['price']) => {
    return `$${price.amount}/${price.unit}`;
  };

  const renderSpecBadges = () => {
    const specs = config.cardSpecFields
      .filter(key => asset.specs[key] !== undefined)
      .slice(0, 3)
      .map(key => {
        const value = asset.specs[key];
        if (typeof value === 'boolean') {
          return value ? key.replace(/([A-Z])/g, ' $1').trim() : null;
        }
        return `${key.replace(/([A-Z])/g, ' $1').trim()}: ${value}`;
      })
      .filter(Boolean);

    return specs.map((spec, i) => (
      <span key={i} className="text-xs text-[var(--text-tertiary)]">
        {spec}{i < specs.length - 1 && <span className="mx-1.5">·</span>}
      </span>
    ));
  };

  if (variant === 'list') {
    return (
      <Link 
        to={`/listing/${asset.id}`}
        className={cn(
          'flex gap-4 p-4 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]',
          'hover:border-accent-500/50 hover:shadow-lg transition-all duration-300 ease-out group',
          className
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image */}
        <div className="relative w-40 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-[var(--bg-tertiary)]">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 skeleton" />
          )}
          <img
            src={asset.images[0] || `https://placehold.co/400x300?text=${config.label}`}
            alt={asset.title}
            className={cn(
              'w-full h-full object-cover transition-all duration-500',
              'group-hover:scale-105',
              !imageLoaded ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-100 blur-0'
            )}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
          {asset.availability.instantBook && (
            <div className="absolute top-2 left-2 transform transition-transform duration-200 group-hover:scale-105">
              <Badge size="sm" variant="success">
                <Zap className="w-3 h-3 mr-1" />
                Instant
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Badge variant="neutral" size="sm" className="mb-1.5 transition-colors group-hover:bg-accent-100 group-hover:text-accent-700 dark:group-hover:bg-accent-900/30">
                {config.label}
              </Badge>
              <h3 className="font-semibold text-[var(--text-primary)] truncate group-hover:text-accent-600 transition-colors duration-200">
                {asset.title}
              </h3>
            </div>
            <motion.button 
              onClick={handleSave}
              className={cn(
                'p-2 rounded-full touch-target-sm',
                isSaved 
                  ? 'text-accent-600 bg-accent-50' 
                  : 'text-[var(--text-tertiary)] hover:bg-[var(--bg-tertiary)] hover:text-accent-600'
              )}
              aria-label={isSaved ? 'Remove from saved' : 'Save to favorites'}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isSaved ? 'saved' : 'unsaved'}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <Heart className={cn('w-4 h-4', isSaved && 'fill-current')} />
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>

          <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)] mt-1">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{asset.location.area}, {asset.location.city}</span>
          </div>

          <div className="flex items-center gap-1 mt-2 flex-wrap">
            {renderSpecBadges()}
          </div>

          <div className="mt-auto pt-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-warning-500 fill-current" />
              <span className="font-medium text-sm">{asset.rating.toFixed(1)}</span>
              <span className="text-sm text-[var(--text-tertiary)]">({asset.reviewsCount})</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-accent-600 transition-colors">
                {formatPrice(asset.price)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid variant (default)
  return (
    <Link 
      to={`/listing/${asset.id}`}
      className={cn(
        'block bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden',
        'transition-all duration-300 ease-out group',
        'hover:border-accent-500/50 hover:shadow-xl hover:-translate-y-1',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-tertiary)]">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 skeleton" />
        )}
        <img
          src={asset.images[0] || `https://placehold.co/400x300?text=${config.label}`}
          alt={asset.title}
          className={cn(
            'w-full h-full object-cover transition-all duration-700 ease-out',
            'group-hover:scale-110',
            !imageLoaded ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-100 blur-0'
          )}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          loading="lazy"
        />
        
        {/* Gradient overlay on hover */}
        <div className={cn(
          'absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent',
          'transition-opacity duration-300',
          isHovered ? 'opacity-100' : 'opacity-0'
        )} />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 transform transition-transform duration-200 group-hover:translate-y-0.5">
          <Badge variant="neutral" size="sm" className="shadow-sm backdrop-blur-sm">
            {config.label}
          </Badge>
          {asset.availability.instantBook && (
            <Badge size="sm" variant="success" className="shadow-sm">
              <Zap className="w-3 h-3 mr-1" />
              Instant
            </Badge>
          )}
        </div>

        {/* Save button */}
        <motion.button 
          onClick={handleSave}
          className={cn(
            'absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md touch-target-sm',
            isSaved 
              ? 'bg-accent-600 text-white shadow-lg' 
              : 'bg-black/40 text-white hover:bg-black/60'
          )}
          aria-label={isSaved ? 'Remove from saved' : 'Save to favorites'}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isSaved ? 'saved' : 'unsaved'}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <Heart className={cn('w-4 h-4', isSaved && 'fill-current')} />
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* Quick view button - slides up on hover */}
        {onQuickView && (
          <button
            onClick={handleQuickView}
            className={cn(
              'absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg shadow-lg',
              'bg-white/95 backdrop-blur-sm text-sm font-medium text-[var(--text-primary)]',
              'transition-all duration-300 ease-out',
              isHovered 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4 pointer-events-none'
            )}
          >
            Quick view
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[var(--text-primary)] line-clamp-1 group-hover:text-accent-600 transition-colors duration-200">
            {asset.title}
          </h3>
        </div>

        <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)] mt-1.5">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{asset.location.area}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-1 mt-2.5">
          {renderSpecBadges()}
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--border-primary)]">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-warning-500 fill-current" />
            <span className="font-medium text-sm">{asset.rating.toFixed(1)}</span>
            <span className="text-sm text-[var(--text-tertiary)]">({asset.reviewsCount})</span>
          </div>
          <div className="text-right">
            <span className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-accent-600 transition-colors duration-200">
              ${asset.price.amount}
            </span>
            <span className="text-sm text-[var(--text-tertiary)]">/{asset.price.unit}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
