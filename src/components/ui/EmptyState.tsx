import { cn } from '../../utils/cn';
import { Button } from './Button';
import { Search, Box, FileX, Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: 'search' | 'box' | 'file' | 'inbox' | React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  search: Search,
  box: Box,
  file: FileX,
  inbox: Inbox,
};

export function EmptyState({
  icon = 'box',
  title,
  description,
  action,
  secondaryAction,
  className,
}: EmptyStateProps) {
  const IconComponent = typeof icon === 'string' ? iconMap[icon] : null;
  
  return (
    <div className={cn(
      'flex flex-col items-center justify-center text-center py-12 px-4',
      className
    )}>
      <div className="w-16 h-16 rounded-2xl bg-[var(--bg-tertiary)] flex items-center justify-center mb-4">
        {IconComponent ? (
          <IconComponent className="w-8 h-8 text-[var(--text-tertiary)]" />
        ) : (
          icon
        )}
      </div>
      
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
        {title}
      </h3>
      
      {description && (
        <p className="text-sm text-[var(--text-tertiary)] max-w-sm mb-6">
          {description}
        </p>
      )}
      
      <div className="flex gap-3">
        {action && (
          <Button onClick={action.onClick}>
            {action.label}
          </Button>
        )}
        {secondaryAction && (
          <Button variant="secondary" onClick={secondaryAction.onClick}>
            {secondaryAction.label}
          </Button>
        )}
      </div>
    </div>
  );
}
