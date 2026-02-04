import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { ButtonVariant, ButtonSize } from '../../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: `
    bg-accent-600 text-white 
    hover:bg-accent-700 hover:shadow-lg hover:shadow-accent-500/25
    active:bg-accent-800 active:translate-y-0
    shadow-sm
  `,
  secondary: `
    bg-[var(--bg-tertiary)] text-[var(--text-primary)] 
    border border-[var(--border-primary)]
    hover:bg-[var(--bg-secondary)] hover:border-[var(--border-hover)]
    hover:shadow-md
    active:bg-[var(--bg-tertiary)]
  `,
  ghost: `
    bg-transparent text-[var(--text-secondary)] 
    hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]
    active:bg-[var(--bg-tertiary)]
  `,
  danger: `
    bg-error-600 text-white 
    hover:bg-error-700 hover:shadow-lg hover:shadow-error-500/25
    active:bg-error-800
    shadow-sm
  `,
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-md min-h-[32px]',
  md: 'px-4 py-2.5 text-sm rounded-lg min-h-[40px]',
  lg: 'px-6 py-3 text-base rounded-xl min-h-[48px]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    variant = 'primary', 
    size = 'md', 
    loading = false, 
    fullWidth = false,
    className, 
    children, 
    disabled,
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center gap-2 font-medium',
          'transition-all duration-200 ease-out',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          'disabled:transform-none disabled:shadow-none',
          'focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2',
          'focus-visible:ring-offset-[var(--bg-primary)]',
          // Hover lift effect (only on enabled buttons)
          'hover:-translate-y-0.5',
          // Variant styles
          variantStyles[variant],
          // Size styles
          sizeStyles[size],
          // Full width
          fullWidth && 'w-full',
          // Loading state
          loading && 'cursor-wait',
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg 
            className="animate-spin h-4 w-4" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle 
              className="opacity-30" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4" 
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" 
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
