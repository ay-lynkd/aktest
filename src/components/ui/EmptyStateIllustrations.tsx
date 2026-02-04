import type { ReactNode } from 'react';

// =============================================================================
// ILLUSTRATION COMPONENTS
// =============================================================================

export function SearchIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="70" r="40" stroke="currentColor" strokeWidth="4" className="text-[var(--border-primary)]" />
      <path d="M110 100L140 130" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-accent-500" />
      <circle cx="80" cy="70" r="25" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-[var(--text-tertiary)]" opacity="0.5" />
      <circle cx="150" cy="40" r="8" fill="currentColor" className="text-warning-300" opacity="0.6" />
      <circle cx="30" cy="120" r="6" fill="currentColor" className="text-accent-200" opacity="0.6" />
      <circle cx="170" cy="110" r="4" fill="currentColor" className="text-success-200" opacity="0.6" />
    </svg>
  );
}

export function NoResultsIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="30" width="120" height="100" rx="8" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <line x1="60" y1="60" x2="140" y2="60" stroke="currentColor" strokeWidth="2" className="text-[var(--border-secondary)]" />
      <line x1="60" y1="80" x2="120" y2="80" stroke="currentColor" strokeWidth="2" className="text-[var(--border-secondary)]" />
      <line x1="60" y1="100" x2="100" y2="100" stroke="currentColor" strokeWidth="2" className="text-[var(--border-secondary)]" />
      <circle cx="160" cy="40" r="20" stroke="currentColor" strokeWidth="3" className="text-error-400" />
      <path d="M150 40L170 40M160 30L160 50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-error-400" transform="rotate(45 160 40)" />
      <circle cx="30" cy="130" r="6" fill="currentColor" className="text-warning-200" opacity="0.6" />
    </svg>
  );
}

export function EmptyBoxIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 50L100 20L160 50V110L100 140L40 110V50Z" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <path d="M40 50L100 80L160 50" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <path d="M100 80V140" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <circle cx="70" cy="45" r="3" fill="currentColor" className="text-[var(--text-tertiary)]" />
      <circle cx="85" cy="38" r="3" fill="currentColor" className="text-[var(--text-tertiary)]" />
      <circle cx="100" cy="31" r="3" fill="currentColor" className="text-[var(--text-tertiary)]" />
      <circle cx="130" cy="100" r="15" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" className="text-accent-300" />
    </svg>
  );
}

export function NoBookingsIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="50" y="20" width="100" height="120" rx="8" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <rect x="70" y="45" width="60" height="4" rx="2" fill="currentColor" className="text-[var(--border-secondary)]" />
      <rect x="70" y="60" width="40" height="4" rx="2" fill="currentColor" className="text-[var(--border-secondary)]" />
      <rect x="70" y="80" width="60" height="30" rx="4" stroke="currentColor" strokeWidth="2" className="text-accent-300" strokeDasharray="4 2" />
      <circle cx="150" cy="130" r="20" fill="currentColor" className="text-success-100" opacity="0.5" />
      <path d="M140 130L147 137L162 122" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-success-500" />
    </svg>
  );
}

export function ErrorIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="80" r="50" stroke="currentColor" strokeWidth="3" className="text-error-200" />
      <circle cx="85" cy="75" r="5" fill="currentColor" className="text-error-500" />
      <circle cx="115" cy="75" r="5" fill="currentColor" className="text-error-500" />
      <path d="M85 100C85 100 90 95 100 95C110 95 115 100 115 100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-error-500" />
      <path d="M60 40L70 50M140 40L130 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-error-300" />
      <circle cx="45" cy="110" r="6" fill="currentColor" className="text-error-100" opacity="0.6" />
      <circle cx="155" cy="60" r="4" fill="currentColor" className="text-error-100" opacity="0.6" />
    </svg>
  );
}

export function NoMessagesIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="40" width="120" height="80" rx="8" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <path d="M40 55L100 95L160 55" stroke="currentColor" strokeWidth="3" className="text-accent-400" />
      <circle cx="170" cy="40" r="15" fill="currentColor" className="text-accent-500" />
      <text x="170" y="46" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">0</text>
      <circle cx="35" cy="120" r="5" fill="currentColor" className="text-[var(--text-tertiary)]" opacity="0.3" />
    </svg>
  );
}

export function NoSavedIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 130L60 100V50C60 45 64 40 70 40H130C136 40 140 45 140 50V100L100 130Z" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <path d="M100 80V110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-accent-300" />
      <path d="M100 60V65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-accent-300" />
      <circle cx="160" cy="45" r="12" stroke="currentColor" strokeWidth="2" className="text-error-300" />
      <path d="M154 45H166M160 39V51" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-error-300" />
    </svg>
  );
}

export function ComingSoonIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="60" width="120" height="60" rx="8" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <path d="M60 60V45C60 35 70 30 80 30H120C130 30 140 35 140 45V60" stroke="currentColor" strokeWidth="3" className="text-[var(--border-primary)]" />
      <circle cx="100" cy="45" r="8" fill="currentColor" className="text-warning-400" />
      <path d="M100 41V45L103 48" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="100" cy="90" r="20" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" className="text-accent-400" />
      <path d="M90 90L97 97L112 82" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-500" />
    </svg>
  );
}

// =============================================================================
// ANIMATED ILLUSTRATION WRAPPER
// =============================================================================

import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface AnimatedIllustrationProps {
  illustration: ReactNode;
  className?: string;
  animate?: boolean;
}

export function AnimatedIllustration({ 
  illustration, 
  className,
  animate = true 
}: AnimatedIllustrationProps) {
  if (!animate) {
    return <div className={className}>{illustration}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        ease: [0.4, 0, 0.2, 1],
        delay: 0.1
      }}
    >
      <motion.div
        animate={{ 
          y: [0, -8, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {illustration}
      </motion.div>
    </motion.div>
  );
}

// =============================================================================
// PRE-BUILT EMPTY STATE COMPONENTS
// =============================================================================

interface EmptyStateCardProps {
  illustration: 'search' | 'noResults' | 'emptyBox' | 'noBookings' | 'error' | 'noMessages' | 'noSaved' | 'comingSoon';
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

const illustrations = {
  search: SearchIllustration,
  noResults: NoResultsIllustration,
  emptyBox: EmptyBoxIllustration,
  noBookings: NoBookingsIllustration,
  error: ErrorIllustration,
  noMessages: NoMessagesIllustration,
  noSaved: NoSavedIllustration,
  comingSoon: ComingSoonIllustration,
};

export function EmptyStateCard({ 
  illustration: illustrationKey, 
  title, 
  description, 
  action,
  className 
}: EmptyStateCardProps) {
  const Illustration = illustrations[illustrationKey];

  return (
    <motion.div 
      className={cn(
        "flex flex-col items-center justify-center text-center p-8",
        "bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)]",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <AnimatedIllustration 
        illustration={<Illustration className="w-40 h-32 text-[var(--text-tertiary)]" />}
        className="mb-6"
      />
      
      <motion.h3 
        className="text-xl font-semibold text-[var(--text-primary)] mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {title}
      </motion.h3>
      
      {description && (
        <motion.p 
          className="text-[var(--text-secondary)] max-w-sm mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {description}
        </motion.p>
      )}
      
      {action && (
        <motion.button
          onClick={action.onClick}
          className="px-6 py-2.5 bg-accent-600 text-white rounded-lg font-medium hover:bg-accent-700 transition-colors"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {action.label}
        </motion.button>
      )}
    </motion.div>
  );
}

export default EmptyStateCard;
