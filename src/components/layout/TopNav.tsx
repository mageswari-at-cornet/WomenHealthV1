import { useNavigate } from 'react-router-dom';
import { Search, Bell, Settings, Stethoscope, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../lib/utils';

interface TopNavProps {
  title: string;
  subtitle?: string;
}

export function TopNav({ title, subtitle }: TopNavProps) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 glass border-b border-theme">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-primary">Fertia</h1>
                <p className="text-xs text-theme-secondary">Fertility Care</p>
              </div>
            </button>
            
            <div className="h-8 w-px bg-theme hidden md:block" />
            
            <div className="hidden md:block">
              <h2 className="text-lg font-semibold text-theme">{title}</h2>
              {subtitle && <p className="text-sm text-theme-secondary">{subtitle}</p>}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-muted" />
              <input
                type="text"
                placeholder="Search..."
                className={cn(
                  'pl-10 pr-4 py-2 w-64 rounded-lg text-sm',
                  'bg-theme-secondary border border-theme',
                  'focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
                  'text-theme placeholder:text-theme-muted'
                )}
              />
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-card border border-theme hover:bg-elevated transition-colors"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-theme-secondary" />
              ) : (
                <Sun className="w-5 h-5 text-secondary" />
              )}
            </button>

            {/* Notifications */}
            <button className="relative p-2.5 rounded-lg bg-card border border-theme hover:bg-elevated transition-colors">
              <Bell className="w-5 h-5 text-theme-secondary" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
            </button>

            {/* Settings */}
            <button className="p-2.5 rounded-lg bg-card border border-theme hover:bg-elevated transition-colors">
              <Settings className="w-5 h-5 text-theme-secondary" />
            </button>

            {/* User */}
            <div className="flex items-center gap-3 pl-3 border-l border-theme">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-theme">Dr. Elena</p>
                <p className="text-xs text-theme-secondary">Gynecologist</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
