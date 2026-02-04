import { useState, useEffect, useRef } from 'react';
import { cn } from '../../utils/cn';
import { Loader2, ImageOff } from 'lucide-react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectRatio?: string;
  placeholder?: 'blur' | 'color' | 'none';
  onLoad?: () => void;
  onError?: () => void;
}

/**
 * LazyImage Component
 * Uses Intersection Observer to load images only when they enter viewport
 * Includes skeleton loader and error state handling
 */
export function LazyImage({
  src,
  alt,
  className,
  containerClassName,
  aspectRatio = '16/9',
  placeholder = 'color',
  onLoad,
  onError,
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if IntersectionObserver is supported
    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers - load immediately
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
        threshold: 0.01,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
    onError?.();
  };

  return (
    <div
      ref={imgRef}
      className={cn(
        'relative overflow-hidden bg-[var(--bg-tertiary)]',
        containerClassName
      )}
      style={{ aspectRatio }}
    >
      {/* Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center">
          {placeholder === 'blur' ? (
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-tertiary)] via-[var(--bg-secondary)] to-[var(--bg-tertiary)] animate-pulse" />
          ) : placeholder === 'color' ? (
            <div className="absolute inset-0 bg-[var(--bg-tertiary)]" />
          ) : null}
          <Loader2 className="w-6 h-6 text-[var(--text-tertiary)] animate-spin" />
        </div>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[var(--text-tertiary)]">
          <ImageOff className="w-8 h-8 mb-2" />
          <span className="text-xs">Failed to load</span>
        </div>
      )}

      {/* Actual Image - only loaded when in view */}
      {isInView && !hasError && (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-300',
            isLoaded ? 'opacity-100' : 'opacity-0',
            className
          )}
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}

/**
 * PreloadImage Component
 * For critical images that should load immediately (above the fold)
 */
export function PreloadImage({
  src,
  alt,
  className,
  containerClassName,
  aspectRatio = '16/9',
}: Omit<LazyImageProps, 'placeholder' | 'onLoad' | 'onError'>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[var(--bg-tertiary)]',
        containerClassName
      )}
      style={{ aspectRatio }}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-[var(--bg-tertiary)] animate-pulse" />
      )}
      
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[var(--text-tertiary)]">
          <ImageOff className="w-8 h-8 mb-2" />
          <span className="text-xs">Failed to load</span>
        </div>
      )}

      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-300',
          isLoaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
      />
    </div>
  );
}

export default LazyImage;
