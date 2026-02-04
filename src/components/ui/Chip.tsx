import { cn } from '../../utils/cn';
import { X } from 'lucide-react';

interface ChipProps {
  label: string;
  onRemove?: () => void;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export function Chip({ 
  label, 
  onRemove, 
  onClick, 
  selected = false,
  disabled = false,
  className,
  icon,
}: ChipProps) {
  const isClickable = !!onClick || !!onRemove;
  
  return (
    <span
      className={cn(
        // Base styles
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium',
        'transition-all duration-200 ease-out',
        // Selected state
        selected 
          ? 'bg-accent-600 text-white border-transparent shadow-sm' 
          : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-primary)]',
        // Hover states
        isClickable && !disabled && [
          'cursor-pointer',
          !selected && 'hover:bg-[var(--bg-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]',
          selected && 'hover:bg-accent-700 hover:shadow-md',
        ],
        // Disabled state
        disabled && 'opacity-50 cursor-not-allowed',
        // Active/Press state
        isClickable && !disabled && 'active:scale-95',
        className
      )}
      onClick={!disabled ? onClick : undefined}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className={cn(
            'ml-0.5 -mr-1 p-0.5 rounded-full transition-all duration-200',
            'hover:bg-current hover:bg-opacity-20',
            'active:scale-90',
            selected ? 'text-white/80' : 'text-[var(--text-tertiary)]'
          )}
          aria-label={`Remove ${label}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </span>
  );
}
