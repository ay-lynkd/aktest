import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { GlobalSearchBar } from '../domain/GlobalSearchBar';
import { Button } from '../ui/Button';
import { Menu, X, Heart, MessageSquare, Calendar, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AppHeaderProps {
  className?: string;
}

export function AppHeader({ className }: AppHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  
  const isSearch = location.pathname === '/app/search';

  const appNavItems = [
    { label: 'Saved', href: '/app/saved', icon: Heart },
    { label: 'Bookings', href: '/app/bookings', icon: Calendar },
    { label: 'Messages', href: '/app/messages', icon: MessageSquare },
  ];

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node) &&
        !profileButtonRef.current?.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileMenuOpen]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header 
      className={cn(
        'sticky top-0 z-40 bg-[var(--bg-primary)] border-b border-[var(--border-primary)]',
        className
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/app" className="flex items-center gap-2 flex-shrink-0" aria-label="BookAnySpace Home">
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-xl text-[var(--text-primary)] hidden sm:block">
              BookAnySpace
            </span>
          </Link>

          {/* Search Bar */}
          {isSearch ? (
            <div className="flex-1 max-w-xl" role="search">
              <GlobalSearchBar variant="compact" />
            </div>
          ) : (
            <div className="flex-1 max-w-md hidden md:block" role="search">
              <GlobalSearchBar variant="compact" />
            </div>
          )}

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {appNavItems.map(item => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2',
                  location.pathname === item.href
                    ? 'text-accent-600 bg-accent-50 dark:bg-accent-900/20'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                )}
                aria-current={location.pathname === item.href ? 'page' : undefined}
              >
                <item.icon className="w-4 h-4" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Profile Menu */}
          <div className="hidden md:flex items-center gap-2">
            <div className="relative" ref={profileMenuRef}>
              <button
                ref={profileButtonRef}
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                  profileMenuOpen 
                    ? 'bg-accent-50 text-accent-600 dark:bg-accent-900/20' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                )}
                aria-expanded={profileMenuOpen}
                aria-haspopup="true"
                aria-label={`User menu for ${user?.name || 'Profile'}`}
              >
                {user?.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt=""
                    className="w-7 h-7 rounded-full object-cover"
                    aria-hidden="true"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-accent-100 flex items-center justify-center" aria-hidden="true">
                    <User className="w-4 h-4 text-accent-600" />
                  </div>
                )}
                <span className="text-sm font-medium max-w-[100px] truncate">
                  {user?.name || 'Profile'}
                </span>
                <ChevronDown className={cn(
                  'w-4 h-4 transition-transform',
                  profileMenuOpen && 'rotate-180'
                )} aria-hidden="true" />
              </button>

              {/* Profile Dropdown */}
              {profileMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div 
                    className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-primary)] shadow-xl z-50 py-2"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="user-menu"
                  >
                    <div className="px-4 py-2 border-b border-[var(--border-primary)] mb-2">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {user?.name}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] truncate">
                        {user?.email}
                      </p>
                    </div>
                    
                    <Link
                      to="/app/profile"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      role="menuitem"
                    >
                      <User className="w-4 h-4" aria-hidden="true" />
                      Profile
                    </Link>
                    
                    <Link
                      to="/app/help"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      role="menuitem"
                    >
                      <span className="w-4 h-4 flex items-center justify-center">?</span>
                      Help
                    </Link>
                    
                    <div className="border-t border-[var(--border-primary)] mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-2 w-full text-sm text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors"
                        role="menuitem"
                      >
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                        Log out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-menu"
          className="md:hidden border-t border-[var(--border-primary)] bg-[var(--bg-primary)]"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="px-4 py-3 space-y-1">
            {/* Search */}
            <div className="pb-3 mb-3 border-b border-[var(--border-primary)]">
              <GlobalSearchBar variant="compact" />
            </div>
            
            {/* User info */}
            <div className="flex items-center gap-3 px-3 py-3 mb-2">
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                  aria-hidden="true"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center" aria-hidden="true">
                  <User className="w-5 h-5 text-accent-600" />
                </div>
              )}
              <div>
                <p className="font-medium text-[var(--text-primary)]">{user?.name}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{user?.email}</p>
              </div>
            </div>
            
            {/* Nav items */}
            {appNavItems.map(item => {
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
                  aria-current={location.pathname === item.href ? 'page' : undefined}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
            
            <Link
              to="/app/profile"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                location.pathname === '/app/profile'
                  ? 'text-accent-600 bg-accent-50 dark:bg-accent-900/20'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
              )}
              aria-current={location.pathname === '/app/profile' ? 'page' : undefined}
            >
              <User className="w-4 h-4" aria-hidden="true" />
              Profile
            </Link>
            
            <div className="pt-3 mt-3 border-t border-[var(--border-primary)] space-y-2">
              <Button 
                variant="secondary" 
                fullWidth
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log out
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
