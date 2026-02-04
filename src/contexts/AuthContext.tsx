import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type UserRole = 'renter' | 'owner' | 'agent';

export interface CommissionPlan {
  defaultRate: number;
  overrides?: Record<string, number>;
}

export interface PayoutSettings {
  bankName?: string;
  accountNumber?: string;
  accountType?: 'checking' | 'savings';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  phone?: string;
  company?: {
    name: string;
    type: 'individual' | 'company';
  };
  verificationStatus?: {
    email: boolean;
    phone: boolean;
    identity: boolean;
    business?: boolean;
  };
  commissionPlan?: CommissionPlan;
  payoutSettings?: PayoutSettings;
  settings?: {
    autoApproveAgentEdits: boolean;
    bookingType: 'instant' | 'enquiry';
    minPrice?: number;
    maxPrice?: number;
  };
}

interface AuthToken {
  token: string;
  expiresAt: number;
  user: User;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, _password: string, role?: UserRole) => Promise<boolean>;
  signup: (name: string, email: string, _password: string, role?: UserRole) => Promise<boolean>;
  agentLogin: (email: string, _password: string) => Promise<boolean>;
  agentSignup: (name: string, email: string, _password: string, agentType: 'individual' | 'company', businessName: string, phone: string) => Promise<boolean>;
  logout: () => void;
  // Dev mode only - wrapped with safety checks
  switchRole?: (role: UserRole) => void;
  // Token info
  tokenExpiresAt: number | null;
  refreshToken: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'bookanyspace_auth';
const TOKEN_LIFETIME = 1000 * 60 * 60 * 24; // 24 hours
const REFRESH_THRESHOLD = 1000 * 60 * 30; // Refresh if expires in 30 min

// Detect if we're in development mode
const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [tokenExpiresAt, setTokenExpiresAt] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check localStorage on mount with token validation
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data: AuthToken = JSON.parse(stored);
        
        // Check if token is expired
        if (data.expiresAt && Date.now() > data.expiresAt) {
          console.log('Token expired, logging out');
          localStorage.removeItem(STORAGE_KEY);
        } else if (data.token && data.user) {
          setUser(data.user);
          setTokenExpiresAt(data.expiresAt);
          setIsAuthenticated(true);
          
          // Set up auto-logout when token expires
          const timeUntilExpiry = data.expiresAt - Date.now();
          if (timeUntilExpiry > 0) {
            setTimeout(() => {
              logout();
            }, timeUntilExpiry);
          }
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  // Persist to localStorage whenever auth state changes
  const persistAuth = useCallback((userData: User, expiresAt: number) => {
    const tokenData: AuthToken = {
      token: generateMockToken(),
      expiresAt,
      user: userData,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tokenData));
    setTokenExpiresAt(expiresAt);
  }, []);

  const generateMockToken = () => {
    return 'mock_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
  };

  const createMockUser = (email: string, name: string, role: UserRole): User => {
    const baseUser: User = {
      id: `${role}_${Date.now()}`,
      name: name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      role,
      avatar: `https://ui-avatars.com/api/?name=${name || email}&background=${role === 'agent' ? '059669' : role === 'owner' ? 'd97706' : '2563eb'}&color=fff`,
      verificationStatus: {
        email: true,
        phone: false,
        identity: false,
      },
    };

    if (role === 'agent') {
      baseUser.commissionPlan = {
        defaultRate: 10,
        overrides: {
          HOTEL: 12,
          WAREHOUSE: 8,
        },
      };
    }

    if (role === 'owner' || role === 'agent') {
      baseUser.settings = {
        autoApproveAgentEdits: false,
        bookingType: 'enquiry',
      };
      baseUser.payoutSettings = {
        bankName: 'Chase Bank',
        accountNumber: '****4532',
        accountType: 'checking',
      };
    }

    return baseUser;
  };

  const login = async (email: string, _password: string, role: UserRole = 'renter'): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockUser = createMockUser(email, '', role);
    const expiresAt = Date.now() + TOKEN_LIFETIME;
    
    setUser(mockUser);
    setIsAuthenticated(true);
    persistAuth(mockUser, expiresAt);
    
    // Set up auto-logout
    setTimeout(() => {
      logout();
    }, TOKEN_LIFETIME);
    
    return true;
  };

  const signup = async (name: string, email: string, _password: string, role: UserRole = 'renter'): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockUser = createMockUser(email, name, role);
    const expiresAt = Date.now() + TOKEN_LIFETIME;
    
    setUser(mockUser);
    setIsAuthenticated(true);
    persistAuth(mockUser, expiresAt);
    
    // Set up auto-logout
    setTimeout(() => {
      logout();
    }, TOKEN_LIFETIME);
    
    return true;
  };

  const agentLogin = async (email: string, _password: string): Promise<boolean> => {
    return login(email, _password, 'agent');
  };

  const agentSignup = async (
    name: string,
    email: string,
    _password: string,
    agentType: 'individual' | 'company',
    businessName: string,
    phone: string
  ): Promise<boolean> => {
    const mockUser = createMockUser(email, name, 'agent');
    mockUser.phone = phone;
    mockUser.company = {
      name: businessName || name,
      type: agentType,
    };
    
    const expiresAt = Date.now() + TOKEN_LIFETIME;
    setUser(mockUser);
    setIsAuthenticated(true);
    persistAuth(mockUser, expiresAt);
    
    // Set up auto-logout
    setTimeout(() => {
      logout();
    }, TOKEN_LIFETIME);
    
    return true;
  };

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    setTokenExpiresAt(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const refreshToken = useCallback(async (): Promise<boolean> => {
    if (!user) return false;
    
    // Simulate token refresh
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newExpiresAt = Date.now() + TOKEN_LIFETIME;
    persistAuth(user, newExpiresAt);
    
    // Reset auto-logout timer
    setTimeout(() => {
      logout();
    }, TOKEN_LIFETIME);
    
    return true;
  }, [user, persistAuth, logout]);

  // Dev helper: switch role without logging out
  // Only available in development mode
  const switchRole = useCallback((role: UserRole) => {
    if (!isDev) {
      console.warn('switchRole is only available in development mode');
      return;
    }
    
    if (user) {
      const updatedUser = createMockUser(user.email, user.name, role);
      const expiresAt = Date.now() + TOKEN_LIFETIME;
      setUser(updatedUser);
      persistAuth(updatedUser, expiresAt);
    }
  }, [user, persistAuth]);

  // Auto-refresh token before expiry
  useEffect(() => {
    if (!tokenExpiresAt || !isAuthenticated) return;
    
    const timeUntilRefresh = tokenExpiresAt - Date.now() - REFRESH_THRESHOLD;
    
    if (timeUntilRefresh > 0) {
      const timer = setTimeout(() => {
        refreshToken();
      }, timeUntilRefresh);
      
      return () => clearTimeout(timer);
    }
  }, [tokenExpiresAt, isAuthenticated, refreshToken]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-600 animate-pulse" />
          <div className="text-[var(--text-secondary)]">Loading...</div>
        </div>
      </div>
    );
  }

  const contextValue: AuthContextType = {
    isAuthenticated,
    user,
    login,
    signup,
    agentLogin,
    agentSignup,
    logout,
    tokenExpiresAt,
    refreshToken,
    // Only expose switchRole in dev mode
    ...(isDev && { switchRole }),
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useIsAuthenticated() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated;
}

export function useRole() {
  const { user } = useAuth();
  return user?.role || null;
}

// Hook to check if token needs refresh
export function useTokenExpiry() {
  const { tokenExpiresAt, refreshToken } = useAuth();
  
  const needsRefresh = tokenExpiresAt ? 
    (tokenExpiresAt - Date.now()) < REFRESH_THRESHOLD : 
    false;
  
  return { needsRefresh, refreshToken };
}
