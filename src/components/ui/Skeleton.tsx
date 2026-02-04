import { cn } from '../../utils/cn';

interface SkeletonProps {
  className?: string;
  variant?: 'default' | 'card' | 'text' | 'avatar' | 'image' | 'stat' | 'list';
  count?: number;
}

/**
 * Skeleton Loading Component
 * Provides placeholder content while data loads
 */
export function Skeleton({ className, variant = 'default', count = 1 }: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-[var(--bg-tertiary)] rounded';
  
  const variants = {
    default: 'h-4 w-full',
    text: 'h-4 w-3/4',
    avatar: 'h-10 w-10 rounded-full',
    image: 'h-48 w-full rounded-lg',
    card: 'h-64 w-full rounded-xl',
    stat: 'h-24 w-full rounded-xl',
    list: 'h-16 w-full',
  };

  if (count > 1) {
    return (
      <div className={cn('space-y-3', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={cn(baseStyles, variants[variant])}
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
    />
  );
}

// =============================================================================
// PRE-BUILT SKELETON PATTERNS
// =============================================================================

/**
 * ListingCardSkeleton - For search results and listing grids
 */
export function ListingCardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-[var(--bg-elevated)] rounded-xl overflow-hidden border border-[var(--border-primary)]">
          {/* Image placeholder */}
          <div className="aspect-[4/3] bg-[var(--bg-tertiary)] animate-pulse" />
          
          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Title */}
            <div className="h-5 bg-[var(--bg-tertiary)] rounded animate-pulse w-3/4" />
            
            {/* Location */}
            <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-1/2" />
            
            {/* Price & Rating */}
            <div className="flex items-center justify-between pt-2">
              <div className="h-5 bg-[var(--bg-tertiary)] rounded animate-pulse w-20" />
              <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-16" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * DashboardStatsSkeleton - For dashboard stats cards
 */
export function DashboardStatsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${Math.min(count, 4)} gap-4`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] animate-pulse" />
          </div>
          <div className="h-8 bg-[var(--bg-tertiary)] rounded animate-pulse w-16 mb-2" />
          <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-24 mb-2" />
          <div className="h-3 bg-[var(--bg-tertiary)] rounded animate-pulse w-32" />
        </div>
      ))}
    </div>
  );
}

/**
 * FormSkeleton - For forms with multiple fields
 */
export function FormSkeleton({ fields = 4 }: { fields?: number }) {
  return (
    <div className="space-y-6 max-w-md">
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-24" />
          <div className="h-10 bg-[var(--bg-tertiary)] rounded-lg animate-pulse w-full" />
        </div>
      ))}
      <div className="h-10 bg-[var(--bg-tertiary)] rounded-lg animate-pulse w-full mt-6" />
    </div>
  );
}

/**
 * ListItemSkeleton - For list views (bookings, messages, etc)
 */
export function ListItemSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div 
          key={i} 
          className="flex items-center gap-4 p-4 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border-primary)]"
        >
          <div className="w-12 h-12 rounded-lg bg-[var(--bg-tertiary)] animate-pulse flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-3/4" />
            <div className="h-3 bg-[var(--bg-tertiary)] rounded animate-pulse w-1/2" />
          </div>
          <div className="h-8 bg-[var(--bg-tertiary)] rounded animate-pulse w-20" />
        </div>
      ))}
    </div>
  );
}

/**
 * ProfileSkeleton - For profile pages
 */
export function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-[var(--bg-tertiary)] animate-pulse" />
        <div className="space-y-2">
          <div className="h-6 bg-[var(--bg-tertiary)] rounded animate-pulse w-48" />
          <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-32" />
        </div>
      </div>
      
      {/* Form fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-24" />
            <div className="h-10 bg-[var(--bg-tertiary)] rounded-lg animate-pulse w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * SearchResultsSkeleton - For search page with filters
 */
export function SearchResultsSkeleton() {
  return (
    <div className="flex gap-6">
      {/* Filters sidebar */}
      <div className="hidden lg:block w-64 space-y-6">
        <div className="h-6 bg-[var(--bg-tertiary)] rounded animate-pulse w-24" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse w-32" />
            <div className="h-2 bg-[var(--bg-tertiary)] rounded animate-pulse w-full" />
            <div className="flex gap-2">
              <div className="h-8 bg-[var(--bg-tertiary)] rounded animate-pulse w-20" />
              <div className="h-8 bg-[var(--bg-tertiary)] rounded animate-pulse w-20" />
            </div>
          </div>
        ))}
      </div>
      
      {/* Results */}
      <div className="flex-1">
        <div className="h-6 bg-[var(--bg-tertiary)] rounded animate-pulse w-48 mb-4" />
        <ListingCardSkeleton count={6} />
      </div>
    </div>
  );
}

/**
 * TableSkeleton - For data tables
 */
export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex gap-4 pb-4 border-b border-[var(--border-primary)]">
        {Array.from({ length: columns }).map((_, i) => (
          <div 
            key={i} 
            className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse flex-1"
            style={{ flex: i === 0 ? 2 : 1 }}
          />
        ))}
      </div>
      
      {/* Rows */}
      <div className="space-y-2 pt-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex gap-4 py-3">
            {Array.from({ length: columns }).map((_, j) => (
              <div 
                key={j} 
                className="h-4 bg-[var(--bg-tertiary)] rounded animate-pulse flex-1"
                style={{ flex: j === 0 ? 2 : 1, animationDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skeleton;
