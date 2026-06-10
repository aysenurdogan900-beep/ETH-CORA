import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

export interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  wrapperClassName?: string;
  large?: boolean;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, onClear, wrapperClassName, large = false, value, ...props }, ref) => {
    return (
      <div className={cn("relative group", wrapperClassName)}>
        <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
          <Search className={cn("text-zinc-400 group-focus-within:text-pink-500 dark:group-focus-within:text-pink-400 transition-colors", large ? "w-6 h-6" : "w-5 h-5")} />
        </div>
        <input
          ref={ref}
          value={value}
          className={cn(
            "w-full bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl md:rounded-3xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 placeholder:text-zinc-500 transition-all backdrop-blur-sm shadow-sm dark:shadow-none",
            large ? "py-4 pl-12 md:pl-14 pr-12 text-lg" : "py-2.5 pl-10 pr-10",
            className
          )}
          {...props}
        />
        {value && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-0 pr-3 md:pr-4 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            <X className={cn(large ? "w-6 h-6" : "w-5 h-5")} />
          </button>
        )}
      </div>
    );
  }
);
SearchBar.displayName = 'SearchBar';
