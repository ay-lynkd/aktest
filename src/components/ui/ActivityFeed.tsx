import { cn } from '../../utils/cn';
import { Check, FileText, User, Send, Edit, AlertCircle, DollarSign, MessageSquare } from 'lucide-react';

export type ActivityType = 
  | 'listing_created' | 'listing_submitted' | 'listing_approved' | 'listing_rejected' | 'listing_published'
  | 'contract_created' | 'contract_signed' | 'contract_sent'
  | 'owner_invited' | 'owner_connected' | 'owner_disconnected'
  | 'booking_created' | 'payment_received' | 'commission_paid'
  | 'withdrawal_requested' | 'withdrawal_processed'
  | 'changes_requested' | 'message_sent';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description?: string;
  timestamp: string;
  actor?: {
    name: string;
    avatar?: string;
  };
  metadata?: Record<string, string>;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
  className?: string;
  maxItems?: number;
}

const activityIcons: Record<ActivityType, React.ReactNode> = {
  listing_created: <FileText className="w-4 h-4" />,
  listing_submitted: <Send className="w-4 h-4" />,
  listing_approved: <Check className="w-4 h-4" />,
  listing_rejected: <AlertCircle className="w-4 h-4" />,
  listing_published: <Check className="w-4 h-4" />,
  contract_created: <FileText className="w-4 h-4" />,
  contract_signed: <Check className="w-4 h-4" />,
  contract_sent: <Send className="w-4 h-4" />,
  owner_invited: <User className="w-4 h-4" />,
  owner_connected: <Check className="w-4 h-4" />,
  owner_disconnected: <AlertCircle className="w-4 h-4" />,
  booking_created: <FileText className="w-4 h-4" />,
  payment_received: <DollarSign className="w-4 h-4" />,
  commission_paid: <DollarSign className="w-4 h-4" />,
  withdrawal_requested: <DollarSign className="w-4 h-4" />,
  withdrawal_processed: <Check className="w-4 h-4" />,
  changes_requested: <Edit className="w-4 h-4" />,
  message_sent: <MessageSquare className="w-4 h-4" />,
};

const activityColors: Record<ActivityType, string> = {
  listing_created: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  listing_submitted: 'bg-warning-100 text-warning-600 dark:bg-warning-900/30 dark:text-warning-400',
  listing_approved: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  listing_rejected: 'bg-error-100 text-error-600 dark:bg-error-900/30 dark:text-error-400',
  listing_published: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  contract_created: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  contract_signed: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  contract_sent: 'bg-warning-100 text-warning-600 dark:bg-warning-900/30 dark:text-warning-400',
  owner_invited: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  owner_connected: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  owner_disconnected: 'bg-error-100 text-error-600 dark:bg-error-900/30 dark:text-error-400',
  booking_created: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  payment_received: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  commission_paid: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  withdrawal_requested: 'bg-warning-100 text-warning-600 dark:bg-warning-900/30 dark:text-warning-400',
  withdrawal_processed: 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400',
  changes_requested: 'bg-warning-100 text-warning-600 dark:bg-warning-900/30 dark:text-warning-400',
  message_sent: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
};

export function ActivityFeed({ activities, className, maxItems }: ActivityFeedProps) {
  const displayItems = maxItems ? activities.slice(0, maxItems) : activities;

  return (
    <div className={cn('space-y-0', className)}>
      {displayItems.map((activity, index) => (
        <div key={activity.id} className="flex gap-4 relative">
          {/* Timeline line */}
          {index < displayItems.length - 1 && (
            <div className="absolute left-5 top-10 bottom-0 w-px bg-[var(--border-primary)]" />
          )}
          
          {/* Icon */}
          <div className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10',
            activityColors[activity.type]
          )}>
            {activityIcons[activity.type]}
          </div>
          
          {/* Content */}
          <div className="flex-1 pb-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {activity.title}
                </p>
                {activity.description && (
                  <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                    {activity.description}
                  </p>
                )}
                {activity.actor && (
                  <div className="flex items-center gap-2 mt-2">
                    {activity.actor.avatar ? (
                      <img 
                        src={activity.actor.avatar} 
                        alt={activity.actor.name}
                        className="w-5 h-5 rounded-full"
                      />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center">
                        <User className="w-3 h-3 text-[var(--text-tertiary)]" />
                      </div>
                    )}
                    <span className="text-xs text-[var(--text-tertiary)]">
                      by {activity.actor.name}
                    </span>
                  </div>
                )}
              </div>
              <span className="text-xs text-[var(--text-tertiary)] whitespace-nowrap">
                {activity.timestamp}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
