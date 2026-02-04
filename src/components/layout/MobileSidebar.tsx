import { useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  X,
  ChevronLeft,
  Users,
  Percent,
  Heart,
  MessageSquare,
  User
} from 'lucide-react';

// Navigation configurations for different roles
const AGENT_NAV_ITEMS = [
  { label: 'Dashboard', href: '/app/agent', icon: LayoutDashboard },
  { label: 'Owners', href: '/app/agent/owners', icon: Users },
  { label: 'Listings', href: '/app/agent/listings', icon: Building2 },
  { label: 'Contracts', href: '/app/agent/contracts', icon: FileText },
  { label: 'Wallet', href: '/app/agent/wallet', icon: Wallet },
  { label: 'Commissions', href: '/app/agent/commissions', icon: Percent },
];

const AGENT_SECONDARY_ITEMS = [
  { label: 'Settings', href: '/app/agent/settings', icon: Settings },
  { label: 'Help', href: '/app/agent/help', icon: HelpCircle },
];

const OWNER_NAV_ITEMS = [
  { label: 'Dashboard', href: '/app/owner', icon: LayoutDashboard },
  { label: 'My Listings', href: '/app/owner/listings', icon: Building2 },
  { label: 'Approvals', href: '/app/owner/approvals', icon: CheckSquare },
  { label: 'Bookings', href: '/app/owner/bookings', icon: Calendar },
  { label: 'Contracts', href: '/app/owner/contracts', icon: FileText },
  { label: 'Wallet', href: '/app/owner/wallet', icon: Wallet },
];

const OWNER_SECONDARY_ITEMS = [
  { label: 'Settings', href: '/app/owner/settings', icon: Settings },
  { label: 'Help', href: '/app/owner/help', icon: HelpCircle },
];

const USER_NAV_ITEMS = [
  { label: 'Dashboard', href: '/app', icon: LayoutDashboard },
  { label: 'My Bookings', href: '/app/bookings', icon: Calendar },
  { label: 'Saved', href: '/app/saved', icon: Heart },
  { label: 'Messages', href: '/app/messages', icon: MessageSquare },
  { label: 'Profile', href: '/app/profile', icon: User },
];

const USER_SECONDARY_ITEMS = [
  { label: 'Settings', href: '/app/settings', icon: Settings },
  { label: 'Help', href: '/app/help', icon: HelpCircle },
];

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  role?: 'agent' | 'owner' | 'user';
}

export function MobileSidebar({ isOpen, onClose, role = 'agent' }: MobileSidebarProps) {
  const location = useLocation();
  const { logout, user } = useAuth();

  const getNavItems = () => {
    switch (role) {
      case 'owner': return { nav: OWNER_NAV_ITEMS, secondary: OWNER_SECONDARY_ITEMS, portalLabel: 'Owner Portal', homeHref: '/app/owner' };
      case 'user': return { nav: USER_NAV_ITEMS, secondary: USER_SECONDARY_ITEMS, portalLabel: 'Dashboard', homeHref: '/app' };
      default: return { nav: AGENT_NAV_ITEMS, secondary: AGENT_SECONDARY_ITEMS, portalLabel: 'Agent Portal', homeHref: '/app/agent' };
    }
  };

  const { nav, secondary, portalLabel, homeHref } = getNavItems();

  const isActive = (href: string) => {
    if (href === '/app/agent' || href === '/app/owner' || href === '/app') {
      return location.pathname === href || location.pathname === `${href}/dashboard`;
    }
    return location.pathname.startsWith(href);
  };

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const sidebarContent = (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={cn(
          'fixed left-0 top-0 bottom-0 w-72 bg-[var(--bg-secondary)] z-50 transform transition-transform duration-300 ease-out flex flex-col lg:hidden',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-[var(--border-primary)] flex items-center justify-between">
          <Link to={homeHref} className="flex items-center gap-2" onClick={onClose}>
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <div>
              <span className="font-bold text-lg text-[var(--text-primary)] block leading-tight">
                BookAnySpace
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">{portalLabel}</span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* User Summary */}
        <div className="p-4 border-b border-[var(--border-primary)]">
          <div className="flex items-center gap-3">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center">
                <span className="text-accent-600 font-semibold">{user?.name?.[0]}</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                {user?.name}
              </p>
              <p className="text-xs text-[var(--text-tertiary)] truncate">
                {role === 'agent' ? (user?.company?.name || 'Individual Agent') : 
                 role === 'owner' ? 'Property Owner' : 'Renter'}
              </p>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                      active
                        ? 'bg-accent-50 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    <Icon className={cn('w-5 h-5', active && 'text-accent-600')} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6">
            <p className="px-3 text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              Support
            </p>
            <ul className="space-y-1">
              {secondary.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className={cn(
                        'flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                        active
                          ? 'bg-accent-50 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      <Icon className={cn('w-5 h-5', active && 'text-accent-600')} />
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
          {role !== 'user' && (
            <Link
              to="/app"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Main App
            </Link>
          )}
          <button
            onClick={() => {
              logout();
              onClose();
            }}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(sidebarContent, document.body);
}
