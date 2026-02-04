import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { useAuth } from '../../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Building2, 
  CheckSquare,
  Calendar,
  FileText, 
  Wallet,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  Crown
} from 'lucide-react';

interface OwnerSidebarProps {
  className?: string;
}

const navItems = [
  { label: 'Dashboard', href: '/app/owner', icon: LayoutDashboard },
  { label: 'My Listings', href: '/app/owner/listings', icon: Building2 },
  { label: 'Approvals', href: '/app/owner/approvals', icon: CheckSquare },
  { label: 'Bookings', href: '/app/owner/bookings', icon: Calendar },
  { label: 'Contracts', href: '/app/owner/contracts', icon: FileText },
  { label: 'Wallet', href: '/app/owner/wallet', icon: Wallet },
];

const secondaryNavItems = [
  { label: 'Settings', href: '/app/owner/settings', icon: Settings },
  { label: 'Help', href: '/app/owner/help', icon: HelpCircle },
];

export function OwnerSidebar({ className }: OwnerSidebarProps) {
  const location = useLocation();
  const { logout, user } = useAuth();

  const isActive = (href: string) => {
    if (href === '/app/owner') {
      return location.pathname === href || location.pathname === '/app/owner/dashboard';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <aside className={cn(
      'w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-primary)] flex flex-col h-full',
      className
    )}>
      {/* Logo */}
      <div className="p-4 border-b border-[var(--border-primary)]">
        <Link to="/app/owner" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
            <Crown className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="font-bold text-lg text-[var(--text-primary)] block leading-tight">
              BookAnySpace
            </span>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                OWNER
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">Portal</span>
            </div>
          </div>
        </Link>
      </div>

      {/* User Summary */}
      <div className="p-4 border-b border-[var(--border-primary)]">
        <div className="flex items-center gap-3">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
              <span className="text-amber-700 font-semibold">{user?.name?.[0]}</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--text-primary)] truncate">
              {user?.name}
            </p>
            <p className="text-xs text-[var(--text-tertiary)] truncate">
              Property Owner
            </p>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Owner navigation">
        <ul className="space-y-1" role="menubar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <li key={item.href} role="none">
                <Link
                  to={item.href}
                  role="menuitem"
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                    active
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  <Icon className={cn('w-4 h-4', active && 'text-amber-600')} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <p className="px-3 text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
            Support
          </p>
          <ul className="space-y-1" role="menubar">
            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <li key={item.href} role="none">
                  <Link
                    to={item.href}
                    role="menuitem"
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                      active
                        ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    <Icon className={cn('w-4 h-4', active && 'text-amber-600')} aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--border-primary)] space-y-2">
        <Link
          to="/app"
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
          aria-label="Return to main application"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          Back to Main App
        </Link>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
          aria-label="Log out of your account"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          Log out
        </button>
      </div>
    </aside>
  );
}
