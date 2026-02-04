import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { AppHeader } from '../layout/AppHeader';
import { Sidebar } from '../layout/Sidebar';

interface ProtectedRouteProps {
  children?: React.ReactNode;
  requireAuth?: boolean;
  layout?: 'default' | 'sidebar';
}

export function ProtectedRoute({ 
  children, 
  requireAuth = true,
  layout = 'default'
}: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // If route requires auth and user is not authenticated, redirect to login
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If route is for guests only (like login) and user is authenticated, redirect to app
  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  // Render with appropriate layout
  if (requireAuth) {
    if (layout === 'sidebar') {
      return (
        <div className="flex h-screen bg-[var(--bg-primary)]">
          <Sidebar className="hidden lg:flex" />
          <div className="flex-1 flex flex-col overflow-hidden">
            <AppHeader />
            <main className="flex-1 overflow-y-auto">
              {children || <Outlet />}
            </main>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[var(--bg-primary)]">
        <AppHeader />
        <main>
          {children || <Outlet />}
        </main>
      </div>
    );
  }

  // For public routes (no auth required)
  return <>{children || <Outlet />}</>;
}

// Public route layout with PublicHeader
export function PublicLayout() {
  const { isAuthenticated } = useAuth();
  
  // If already authenticated, don't show public layout with login/signup buttons
  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <Outlet />
    </div>
  );
}
