import { Bell, Search, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../lib/utils';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left Section */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className={cn(
                'pl-10 pr-4 py-2 w-64 rounded-xl text-sm',
                'bg-slate-100 dark:bg-slate-700',
                'border border-transparent',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                'text-slate-900 dark:text-slate-100 placeholder-slate-400',
                'transition-all duration-200'
              )}
            />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={cn(
              'p-2 rounded-xl transition-all duration-200',
              'bg-slate-100 dark:bg-slate-700',
              'text-slate-600 dark:text-slate-400',
              'hover:bg-slate-200 dark:hover:bg-slate-600',
              'focus:outline-none focus:ring-2 focus:ring-primary-500'
            )}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>

          {/* Notifications */}
          <button
            className={cn(
              'relative p-2 rounded-xl transition-all duration-200',
              'bg-slate-100 dark:bg-slate-700',
              'text-slate-600 dark:text-slate-400',
              'hover:bg-slate-200 dark:hover:bg-slate-600'
            )}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full animate-pulse" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Dr. Elena</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Gynecologist</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}