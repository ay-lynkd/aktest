import { cn } from '../../utils/cn';

export type StatusType = 
  | 'draft' | 'submitted' | 'approved' | 'rejected' | 'live' | 'paused'
  | 'pending' | 'signed' | 'archived' | 'completed' | 'cancelled'
  | 'processing' | 'paid' | 'withdrawn' | 'failed'
  | 'connected' | 'disconnected' | 'invited';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  size?: 'sm' | 'md';
}

const statusConfig: Record<StatusType, { label: string; variant: 'default' | 'success' | 'warning' | 'error' | 'info' | 'neutral' }> = {
  // Listing statuses
  draft: { label: 'Draft', variant: 'neutral' },
  submitted: { label: 'Submitted', variant: 'warning' },
  approved: { label: 'Approved', variant: 'success' },
  rejected: { label: 'Rejected', variant: 'error' },
  live: { label: 'Live', variant: 'success' },
  paused: { label: 'Paused', variant: 'warning' },
  
  // Contract statuses
  pending: { label: 'Pending', variant: 'warning' },
  signed: { label: 'Signed', variant: 'success' },
  archived: { label: 'Archived', variant: 'neutral' },
  completed: { label: 'Completed', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'error' },
  
  // Payment/Transaction statuses
  processing: { label: 'Processing', variant: 'info' },
  paid: { label: 'Paid', variant: 'success' },
  withdrawn: { label: 'Withdrawn', variant: 'success' },
  failed: { label: 'Failed', variant: 'error' },
  
  // Connection statuses
  connected: { label: 'Connected', variant: 'success' },
  disconnected: { label: 'Disconnected', variant: 'error' },
  invited: { label: 'Invited', variant: 'warning' },
};

const variantStyles = {
  default: 'bg-accent-100 text-accent-700 border-accent-200 dark:bg-accent-900/30 dark:text-accent-300 dark:border-accent-800',
  success: 'bg-success-50 text-success-700 border-success-200 dark:bg-success-900/30 dark:text-success-400 dark:border-success-800',
  warning: 'bg-warning-50 text-warning-700 border-warning-200 dark:bg-warning-900/30 dark:text-warning-400 dark:border-warning-800',
  error: 'bg-error-50 text-error-700 border-error-200 dark:bg-error-900/30 dark:text-error-400 dark:border-error-800',
  info: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
  neutral: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border-[var(--border-primary)]',
};

export function StatusBadge({ status, className, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, variant: 'neutral' };
  
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-full border',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
        variantStyles[config.variant],
        className
      )}
    >
      {config.label}
    </span>
  );
}
