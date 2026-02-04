import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { GlobalSearchBar } from '../domain/GlobalSearchBar';
import { Button } from '../ui/Button';
import { Menu, X, User, Heart, MessageSquare, Calendar } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isHome = location.pathname === '/';
  const isSearch = location.pathname === '/search';

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: User },
    { label: 'Saved', href: '/saved', icon: Heart },
    { label: 'Bookings', href: '/bookings', icon: Calendar },
    { label: 'Messages', href: '/messages', icon: MessageSquare },
  ];

  return (
    <header className={cn(
      'sticky top-0 z-40 bg-[var(--bg-primary)] border-b border-[var(--border-primary)]',
      className
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-xl text-[var(--text-primary)] hidden sm:block">
              BookAnySpace
            </span>
          </Link>

          {/* Search Bar */}
          {isSearch ? (
            <div className="flex-1 max-w-xl">
              <GlobalSearchBar variant="compact" />
            </div>
          ) : !isHome ? (
            <div className="flex-1 max-w-md hidden md:block">
              <GlobalSearchBar variant="compact" />
            </div>
          ) : null}

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === item.href
                    ? 'text-accent-600 bg-accent-50 dark:bg-accent-900/20'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button size="sm">
              Sign up
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--border-primary)] bg-[var(--bg-primary)]">
          <div className="px-4 py-3 space-y-1">
            {!isHome && !isSearch && (
              <div className="pb-3 mb-3 border-b border-[var(--border-primary)]">
                <GlobalSearchBar variant="compact" />
              </div>
            )}
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    location.pathname === item.href
                      ? 'text-accent-600 bg-accent-50 dark:bg-accent-900/20'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-[var(--border-primary)] space-y-2">
              <Button variant="secondary" fullWidth>
                Log in
              </Button>
              <Button fullWidth>
                Sign up
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
