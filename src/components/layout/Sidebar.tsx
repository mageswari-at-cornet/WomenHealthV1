import { NavLink, useLocation } from 'react-router-dom';
import { 
  Users, 
  ClipboardList, 
  Activity, 
  BarChart3, 
  Settings,
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { path: '/', icon: Users, label: 'Patients' },
  { path: '/assessments', icon: ClipboardList, label: 'Assessments' },
  { path: '/lab-results', icon: Activity, label: 'Lab Results' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Fertia
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Fertility Care</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path !== '/' && location.pathname.startsWith(item.path));
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                isActive 
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-slate-200'
              )}
            >
              <Icon className={cn(
                'w-5 h-5 transition-transform duration-200',
                isActive ? 'scale-110' : 'group-hover:scale-105'
              )} />
              <span>{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Pro Features</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
            Unlock AI-powered fertility predictions
          </p>
          <button className="w-full py-2 px-3 bg-primary-500 hover:bg-primary-600 text-white text-xs font-medium rounded-lg transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}