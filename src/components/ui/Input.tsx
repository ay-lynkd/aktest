import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helper, leftIcon, rightIcon, rightElement, className, style, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
            {label}
          </label>
        )}
        <div className="relative group flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 top-0 bottom-0 flex items-center justify-center h-full text-[var(--text-tertiary)] group-focus-within:text-accent-600 transition-colors duration-200 pointer-events-none">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              // Base styles
              'w-full rounded-lg text-sm text-[var(--text-primary)]',
              'placeholder:text-[var(--text-tertiary)]',
              'transition-all duration-200 ease-out',
              // Border styles with explicit fallbacks
              'border',
              error 
                ? 'border-error-500 focus:border-error-500' 
                : 'border-[#d4d4d4] dark:border-[#404040] focus:border-accent-500',
              // Background
              'bg-[#fafafa] dark:bg-[#171717]',
              // Focus styles (disable default blue ring)
              'focus:outline-none focus:ring-0',
              // Hover styles
              'hover:border-[#a3a3a3]',
              // Disabled styles
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[#f5f5f5]',
              // Padding adjustments - extra space when icons present
              leftIcon && 'pl-14',
              rightIcon && !rightElement && 'pr-12',
              rightElement && 'pr-12',
              'py-2.5 px-10',
              className
            )}
            style={{
              backgroundColor: 'var(--bg-secondary, #fafafa)',
              borderColor: error ? undefined : 'var(--border-secondary, #d4d4d4)',
              ...style
            }}
            aria-invalid={error ? 'true' : 'false'}
            {...props}
          />
          {rightIcon && !rightElement && (
            <div className="absolute right-3.5 top-0 bottom-0 flex items-center justify-center h-full text-[var(--text-tertiary)] pointer-events-none">
              {rightIcon}
            </div>
          )}
          {rightElement && (
            <div className="absolute right-2 top-0 bottom-0 flex items-center justify-center h-full">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-error-600 flex items-center gap-1 animate-fade-in" role="alert">
            <span className="inline-block w-1 h-1 rounded-full bg-error-500" />
            {error}
          </p>
        )}
        {helper && !error && (
          <p className="mt-1.5 text-xs text-[var(--text-tertiary)]" id={`${props.id}-helper`}>{helper}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
