import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helper?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helper, options, placeholder, className, style, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={cn(
              // Base styles
              'w-full rounded-lg text-sm text-[var(--text-primary)]',
              'focus:outline-none focus:ring-4 focus:ring-accent-500/10',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              // Border with explicit fallback
              'border',
              error 
                ? 'border-error-500 focus:border-error-500' 
                : 'border-[#d4d4d4] dark:border-[#404040] focus:border-accent-500',
              // Background
              'bg-[#fafafa] dark:bg-[#171717]',
              // Hover
              'hover:border-[#a3a3a3]',
              // Padding
              'py-2.5 px-4 pr-10 appearance-none',
              className
            )}
            style={{
              backgroundColor: 'var(--bg-secondary, #fafafa)',
              borderColor: error ? undefined : 'var(--border-secondary, #d4d4d4)',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
              ...style
            }}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>{placeholder}</option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-error-600">{error}</p>
        )}
        {helper && !error && (
          <p className="mt-1.5 text-xs text-[var(--text-tertiary)]">{helper}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
