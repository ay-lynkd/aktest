import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Outlet, 
  Navigate, 
  useNavigate,
  useLocation,
} from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Suspense, lazy } from 'react';
import { AuthProvider, useAuth, type UserRole } from './contexts/AuthContext';
import { PublicHeader } from './components/layout/PublicHeader';
import { AppHeader } from './components/layout/AppHeader';
import { ToastProvider } from './components/ui/Toast';
import { Loader2 } from 'lucide-react';
import { cn } from './utils/cn';
import { PageTransition } from './components/ui/PageTransition';

// =============================================================================
// EAGER LOADED - Critical for initial render
// =============================================================================
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { NotFound } from './pages/NotFound';

// =============================================================================
// LAZY LOADED - Public pages
// =============================================================================
const Search = lazy(() => import('./pages/Search').then(m => ({ default: m.Search })));
const ListingDetail = lazy(() => import('./pages/ListingDetail').then(m => ({ default: m.ListingDetail })));
const AgentSignup = lazy(() => import('./pages/AgentSignup').then(m => ({ default: m.AgentSignup })));
const AgentLogin = lazy(() => import('./pages/AgentLogin').then(m => ({ default: m.AgentLogin })));
const OwnerSignup = lazy(() => import('./pages/OwnerSignup').then(m => ({ default: m.OwnerSignup })));

// =============================================================================
// LAZY LOADED - Renter app pages (chunk: renter)
// =============================================================================
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Bookings = lazy(() => import('./pages/Bookings').then(m => ({ default: m.Bookings })));
const Saved = lazy(() => import('./pages/Saved').then(m => ({ default: m.Saved })));
const Messages = lazy(() => import('./pages/Messages').then(m => ({ default: m.Messages })));
const Profile = lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const Help = lazy(() => import('./pages/Help').then(m => ({ default: m.Help })));
const Booking = lazy(() => import('./pages/Booking').then(m => ({ default: m.Booking })));

// =============================================================================
// LAZY LOADED - Agent Portal (chunk: agent)
// =============================================================================
const AgentDashboard = lazy(() => import('./pages/agent/AgentDashboard').then(m => ({ default: m.AgentDashboard })));
const AgentOwners = lazy(() => import('./pages/agent/AgentOwners').then(m => ({ default: m.AgentOwners })));
const AgentListings = lazy(() => import('./pages/agent/AgentListings').then(m => ({ default: m.AgentListings })));
const AgentContracts = lazy(() => import('./pages/agent/AgentContracts').then(m => ({ default: m.AgentContracts })));
const AgentWallet = lazy(() => import('./pages/agent/AgentWallet').then(m => ({ default: m.AgentWallet })));
const AgentCommissions = lazy(() => import('./pages/agent/AgentCommissions').then(m => ({ default: m.AgentCommissions })));
const AgentListingDetail = lazy(() => import('./pages/agent/ListingDetail').then(m => ({ default: m.ListingDetail })));
const OwnerDetail = lazy(() => import('./pages/agent/OwnerDetail').then(m => ({ default: m.OwnerDetail })));
const NewListing = lazy(() => import('./pages/agent/NewListing').then(m => ({ default: m.NewListing })));

// =============================================================================
// LAZY LOADED - Owner Portal (chunk: owner)
// =============================================================================
const OwnerDashboard = lazy(() => import('./pages/owner/OwnerDashboard').then(m => ({ default: m.OwnerDashboard })));
const OwnerListings = lazy(() => import('./pages/owner/OwnerListings').then(m => ({ default: m.OwnerListings })));
const OwnerListingDetail = lazy(() => import('./pages/owner/OwnerListingDetail').then(m => ({ default: m.OwnerListingDetail })));
const OwnerNewListing = lazy(() => import('./pages/owner/OwnerNewListing').then(m => ({ default: m.OwnerNewListing })));
const OwnerApprovals = lazy(() => import('./pages/owner/OwnerApprovals').then(m => ({ default: m.OwnerApprovals })));
const OwnerWallet = lazy(() => import('./pages/owner/OwnerWallet').then(m => ({ default: m.OwnerWallet })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

// =============================================================================
// LOADING COMPONENTS
// =============================================================================

function PageLoader({ className }: { className?: string }) {
  return (
    <div className={cn(
      "min-h-[50vh] flex items-center justify-center",
      className
    )}>
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-accent-600" />
        <span className="text-sm text-[var(--text-secondary)]">Loading...</span>
      </div>
    </div>
  );
}

function FullPageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-accent-600 flex items-center justify-center animate-pulse">
          <span className="text-white font-bold text-xl">B</span>
        </div>
        <div className="flex items-center gap-2 text-[var(--text-secondary)]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Loading...</span>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// LAYOUT COMPONENTS
// =============================================================================

// Public layout with PublicHeader
function PublicLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <PublicHeader />
      <Suspense fallback={isHome ? undefined : <PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
}

// Protected layout - requires auth
function ProtectedLayout() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />;
}

// Renter layout (default user layout)
function RenterLayout() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <AppHeader />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
}

// Agent Portal layout
function AgentLayout() {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user?.role === 'owner') {
    return <Navigate to="/app/owner" replace />;
  }
  
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Outlet />
    </Suspense>
  );
}

// Owner Portal layout
function OwnerLayout() {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user?.role === 'agent') {
    return <Navigate to="/app/agent" replace />;
  }
  
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Outlet />
    </Suspense>
  );
}

// Auth layout (redirects to appropriate portal if already logged in)
function AuthLayout() {
  const { isAuthenticated, user } = useAuth();
  
  if (isAuthenticated) {
    if (user?.role === 'agent') return <Navigate to="/app/agent" replace />;
    if (user?.role === 'owner') return <Navigate to="/app/owner" replace />;
    return <Navigate to="/app" replace />;
  }
  
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Outlet />
    </Suspense>
  );
}

// =============================================================================
// DEV COMPONENTS
// =============================================================================

function DevRoleSwitcher() {
  const { user, switchRole, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleSwitch = (role: UserRole) => {
    switchRole?.(role);
    if (role === 'agent') navigate('/app/agent');
    else if (role === 'owner') navigate('/app/owner');
    else navigate('/app');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] p-4">
      <div className="bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Dev Role Switcher</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6">
          Current role: <span className="font-medium capitalize">{user?.role}</span>
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => handleSwitch('renter')}
            className="w-full p-4 rounded-xl border border-[var(--border-primary)] hover:border-accent-500 hover:bg-accent-50 dark:hover:bg-accent-900/20 transition-colors text-left"
          >
            <p className="font-medium text-[var(--text-primary)]">Renter</p>
            <p className="text-sm text-[var(--text-secondary)]">Browse and book spaces</p>
          </button>
          
          <button
            onClick={() => handleSwitch('owner')}
            className="w-full p-4 rounded-xl border border-[var(--border-primary)] hover:border-accent-500 hover:bg-accent-50 dark:hover:bg-accent-900/20 transition-colors text-left"
          >
            <p className="font-medium text-[var(--text-primary)]">Owner</p>
            <p className="text-sm text-[var(--text-secondary)]">Manage properties and payouts</p>
          </button>
          
          <button
            onClick={() => handleSwitch('agent')}
            className="w-full p-4 rounded-xl border border-[var(--border-primary)] hover:border-accent-500 hover:bg-accent-50 dark:hover:bg-accent-900/20 transition-colors text-left"
          >
            <p className="font-medium text-[var(--text-primary)]">Agent</p>
            <p className="text-sm text-[var(--text-secondary)]">Manage listings for owners</p>
          </button>
        </div>
        
        <button
          onClick={logout}
          className="w-full mt-6 p-3 rounded-lg text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors text-sm font-medium"
        >
          Log out
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// ROUTES
// =============================================================================

function AppRoutes() {
  return (
    <PageTransition mode="fade">
    <Routes>
      {/* Public routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
      </Route>
      
      {/* Auth routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/agentlogin" element={<AgentLogin />} />
        <Route path="/agentsignup" element={<AgentSignup />} />
        <Route path="/ownersignup" element={<OwnerSignup />} />
      </Route>
      
      {/* Dev role switcher */}
      <Route element={<ProtectedLayout />}>
        <Route path="/dev/role" element={<DevRoleSwitcher />} />
      </Route>
      
      {/* Renter/User routes */}
      <Route element={<RenterLayout />}>
        <Route path="/app" element={<Dashboard />} />
        <Route path="/app/search" element={<Search />} />
        <Route path="/app/listing/:id" element={<ListingDetail />} />
        <Route path="/app/booking/:id" element={<Booking />} />
        <Route path="/app/bookings" element={<Bookings />} />
        <Route path="/app/saved" element={<Saved />} />
        <Route path="/app/messages" element={<Messages />} />
        <Route path="/app/profile" element={<Profile />} />
        <Route path="/app/settings" element={<Profile />} />
        <Route path="/app/help" element={<Help />} />
      </Route>
      
      {/* Agent Portal routes */}
      <Route element={<AgentLayout />}>
        <Route path="/app/agent" element={<AgentDashboard />} />
        <Route path="/app/agent/dashboard" element={<AgentDashboard />} />
        <Route path="/app/agent/owners" element={<AgentOwners />} />
        <Route path="/app/agent/owners/new" element={<AgentOwners />} />
        <Route path="/app/agent/owners/:ownerId" element={<AgentOwners />} />
        <Route path="/app/agent/listings" element={<AgentListings />} />
        <Route path="/app/agent/listings/new" element={<NewListing />} />
        <Route path="/app/agent/listings/:id" element={<AgentListingDetail />} />
        <Route path="/app/agent/owners/:ownerId" element={<OwnerDetail />} />
        <Route path="/app/agent/contracts" element={<AgentContracts />} />
        <Route path="/app/agent/wallet" element={<AgentWallet />} />
        <Route path="/app/agent/commissions" element={<AgentCommissions />} />
        <Route path="/app/agent/settings" element={<AgentDashboard />} />
        <Route path="/app/agent/help" element={<Help />} />
      </Route>
      
      {/* Owner Portal routes */}
      <Route element={<OwnerLayout />}>
        <Route path="/app/owner" element={<OwnerDashboard />} />
        <Route path="/app/owner/dashboard" element={<OwnerDashboard />} />
        <Route path="/app/owner/listings" element={<OwnerListings />} />
        <Route path="/app/owner/listings/new" element={<OwnerNewListing />} />
        <Route path="/app/owner/listings/:id" element={<OwnerListingDetail />} />
        <Route path="/app/owner/approvals" element={<OwnerApprovals />} />
        <Route path="/app/owner/bookings" element={<Bookings />} />
        <Route path="/app/owner/contracts" element={<AgentContracts />} />
        <Route path="/app/owner/wallet" element={<OwnerWallet />} />
        <Route path="/app/owner/settings" element={<Profile />} />
        <Route path="/app/owner/help" element={<Help />} />
      </Route>
      
      {/* Legacy route redirects */}
      <Route path="/dashboard" element={<Navigate to="/app" replace />} />
      <Route path="/auth" element={<Navigate to="/login" replace />} />
      <Route path="/agent/dashboard" element={<Navigate to="/app/agent" replace />} />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
    </PageTransition>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <AppRoutes />
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
