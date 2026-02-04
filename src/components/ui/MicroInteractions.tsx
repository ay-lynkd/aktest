import { motion } from 'framer-motion';
import { useState, forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { ReactNode, InputHTMLAttributes } from 'react';

// =============================================================================
// ANIMATED BUTTON
// =============================================================================

interface AnimatedButtonProps {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  ripple?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, className, variant = 'primary', size = 'md', loading, ripple = true, disabled, type = 'button', onClick }, ref) => {
    const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (ripple && !loading) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();
        setRipples(prev => [...prev, { x, y, id }]);
        setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600);
      }
      onClick?.(e);
    };

    const variants = {
      primary: 'bg-accent-600 text-white hover:bg-accent-700 shadow-sm hover:shadow-md',
      secondary: 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-primary)] hover:bg-[var(--bg-tertiary)]',
      ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]',
      danger: 'bg-error-600 text-white hover:bg-error-700',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return (
      <motion.button
        ref={ref}
        type={type}
        className={cn(
          'relative overflow-hidden rounded-lg font-medium transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-accent-500/50',
          variants[variant],
          sizes[size],
          loading && 'opacity-70 cursor-not-allowed',
          className
        )}
        whileHover={loading ? undefined : { scale: 1.02 }}
        whileTap={loading ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        onClick={handleClick}
        disabled={loading || disabled}
      >
        {/* Ripple effects */}
        {ripples.map(ripple => (
          <motion.span
            key={ripple.id}
            className="absolute bg-white/30 rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
            initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.5 }}
            animate={{ 
              width: 400, 
              height: 400, 
              x: -200, 
              y: -200, 
              opacity: 0 
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        ))}
        
        {/* Loading spinner */}
        {loading && (
          <motion.span
            className="absolute left-4 top-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </motion.span>
        )}
        
        <span className={cn('relative z-10', loading && 'pl-6')}>{children}</span>
      </motion.button>
    );
  }
);

AnimatedButton.displayName = 'AnimatedButton';

// =============================================================================
// ANIMATED CHECKBOX
// =============================================================================

interface AnimatedCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  description?: string;
}

export function AnimatedCheckbox({ 
  className, 
  label, 
  description,
  checked,
  ...props 
}: AnimatedCheckboxProps) {
  return (
    <label className={cn('flex items-start gap-3 cursor-pointer group', className)}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          {...props}
        />
        <motion.div
          className={cn(
            'w-5 h-5 rounded border-2 transition-colors duration-200',
            'border-[var(--border-primary)] bg-[var(--bg-primary)]',
            'peer-checked:bg-accent-600 peer-checked:border-accent-600',
            'group-hover:border-accent-400'
          )}
          whileTap={{ scale: 0.9 }}
        >
          <motion.svg
            viewBox="0 0 14 14"
            className="w-full h-full p-0.5"
            initial={false}
            animate={{ 
              scale: checked ? 1 : 0,
              opacity: checked ? 1 : 0
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <motion.path
              d="M2 7L5.5 10.5L12 3.5"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: checked ? 1 : 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
            />
          </motion.svg>
        </motion.div>
      </div>
      {(label || description) && (
        <div className="flex-1">
          {label && <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>}
          {description && (
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{description}</p>
          )}
        </div>
      )}
    </label>
  );
}

// =============================================================================
// ANIMATED INPUT
// =============================================================================

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
}

export const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ className, label, error, leftIcon, rightElement, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <motion.label 
            className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5"
            animate={{ 
              color: isFocused ? 'var(--accent-600)' : 'var(--text-secondary)'
            }}
          >
            {label}
          </motion.label>
        )}
        <motion.div 
          className={cn(
            'relative flex items-center rounded-lg border bg-[var(--bg-secondary)] transition-colors',
            error 
              ? 'border-error-500' 
              : isFocused 
                ? 'border-accent-500 ring-2 ring-accent-500/20' 
                : 'border-[var(--border-primary)] hover:border-[var(--border-secondary)]'
          )}
          animate={{
            boxShadow: isFocused 
              ? '0 0 0 4px var(--accent-500, #0891b2)20' 
              : '0 0 0 0px transparent'
          }}
          transition={{ duration: 0.2 }}
        >
          {leftIcon && (
            <motion.div 
              className="absolute left-3.5 text-[var(--text-tertiary)]"
              animate={{ 
                color: isFocused ? 'var(--accent-600)' : 'var(--text-tertiary)',
                scale: isFocused ? 1.1 : 1
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {leftIcon}
            </motion.div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
              'focus:outline-none py-2.5',
              leftIcon && 'pl-10',
              rightElement && 'pr-10',
              !leftIcon && !rightElement && 'px-3',
              className
            )}
            onFocus={(e) => { setIsFocused(true); props.onFocus?.(e); }}
            onBlur={(e) => { setIsFocused(false); props.onBlur?.(e); }}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3">
              {rightElement}
            </div>
          )}
        </motion.div>
        {error && (
          <motion.p 
            className="mt-1.5 text-xs text-error-600"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

AnimatedInput.displayName = 'AnimatedInput';

// =============================================================================
// TOGGLE SWITCH
// =============================================================================

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ToggleSwitch({ checked, onChange, label, size = 'md' }: ToggleSwitchProps) {
  const sizes = {
    sm: { width: 36, height: 20, knob: 14 },
    md: { width: 48, height: 26, knob: 20 },
    lg: { width: 60, height: 32, knob: 26 },
  };

  const s = sizes[size];

  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <motion.div
        className={cn(
          'relative rounded-full cursor-pointer',
          checked ? 'bg-accent-600' : 'bg-[var(--bg-tertiary)]'
        )}
        style={{ width: s.width, height: s.height }}
        onClick={() => onChange(!checked)}
        initial={false}
        animate={{ backgroundColor: checked ? 'var(--accent-600)' : 'var(--bg-tertiary)' }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 bg-white rounded-full shadow-sm"
          style={{ width: s.knob, height: s.knob }}
          animate={{ 
            left: checked ? s.width - s.knob - 3 : 3,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          whileTap={{ scale: 0.9 }}
        />
      </motion.div>
      {label && <span className="text-sm text-[var(--text-primary)]">{label}</span>}
    </label>
  );
}

// =============================================================================
// BOUNCE ICON
// =============================================================================

interface BounceIconProps {
  children: ReactNode;
  active?: boolean;
  className?: string;
  onClick?: () => void;
}

export function BounceIcon({ children, active, className, onClick }: BounceIconProps) {
  return (
    <motion.button
      className={cn('p-2 rounded-full transition-colors', className)}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.85 }}
      animate={active ? {
        scale: [1, 1.3, 0.9, 1.1, 1],
        rotate: [0, -10, 10, -5, 0],
      } : {}}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.button>
  );
}

// =============================================================================
// PULSE BADGE
// =============================================================================

interface PulseBadgeProps {
  children: ReactNode;
  color?: 'accent' | 'success' | 'warning' | 'error';
  className?: string;
  pulse?: boolean;
}

export function PulseBadge({ children, color = 'accent', className, pulse = true }: PulseBadgeProps) {
  const colors = {
    accent: 'bg-accent-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
  };

  return (
    <span className={cn('relative inline-flex', className)}>
      {pulse && (
        <span className={cn(
          'absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping',
          colors[color]
        )} />
      )}
      <span className={cn(
        'relative inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full text-white',
        colors[color]
      )}>
        {children}
      </span>
    </span>
  );
}

// =============================================================================
// STAGGERED LIST
// =============================================================================

interface StaggeredListProps {
  children: ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
}

export function StaggeredList({ 
  children, 
  className, 
  itemClassName,
  staggerDelay = 0.05 
}: StaggeredListProps) {
  return (
    <motion.div 
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: staggerDelay }
        }
      }}
    >
      {children.map((child, index) => (
        <motion.div
          key={index}
          className={itemClassName}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { type: 'spring', stiffness: 400, damping: 30 }
            }
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

export default AnimatedButton;
