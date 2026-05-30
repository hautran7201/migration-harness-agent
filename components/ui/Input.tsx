import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'error' | 'search';
  error?: string;
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = 'default', error, label, type = 'text', ...props }, ref) => {
    const baseStyles = 'w-full rounded-lg border px-4 py-2 text-base transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50';

    const variants = {
      default: 'border-slate-300 focus:border-indigo-600 focus:ring-indigo-600',
      error: 'border-red-500 focus:border-red-600 focus:ring-red-600',
      search: 'border-slate-300 focus:border-indigo-600 focus:ring-indigo-600 pl-10',
    };

    return (
      <div className="w-full">
        {label && (
          <label className="mb-1 block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={cn(baseStyles, variants[error ? 'error' : variant], className)}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
