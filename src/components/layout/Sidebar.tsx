import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { 
  LayoutDashboard, 
  Calendar, 
  Heart, 
  MessageSquare, 
  User, 
  Settings, 
  HelpCircle,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  className?: string;
}

const navSections = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/app', icon: LayoutDashboard },
      { label: 'My Bookings', href: '/app/bookings', icon: Calendar },
      { label: 'Saved', href: '/app/saved', icon: Heart },
      { label: 'Messages', href: '/app/messages', icon: MessageSquare },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Profile', href: '/app/profile', icon: User },
      { label: 'Settings', href: '/app/settings', icon: Settings },
      { label: 'Help & Support', href: '/app/help', icon: HelpCircle },
    ],
  },
];

export function Sidebar({ className }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className={cn(
      'w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-primary)] flex flex-col h-full',
      className
    )}>
      <div className="p-4">
        <Link to="/app" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">B</span>
          </div>
          <span className="font-bold text-lg text-[var(--text-primary)]">
            BookAnySpace
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navSections.map((section, idx) => (
          <div key={idx}>
            <h3 className="px-3 text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href || 
                        (item.href !== '/app' && location.pathname.startsWith(`${item.href}/`)) ||
                        (item.href === '/app' && location.pathname === '/app');
                
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                        isActive
                          ? 'bg-accent-50 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      <Icon className={cn(
                        'w-4 h-4',
                        isActive && 'text-accent-600'
                      )} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-[var(--border-primary)]">
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors">
          <LogOut className="w-4 h-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}
