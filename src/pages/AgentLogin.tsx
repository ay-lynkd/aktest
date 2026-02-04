import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, ArrowRight, Github, Chrome, CheckCircle } from 'lucide-react';

interface LocationState {
  from?: { pathname: string };
}

export function AgentLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { agentLogin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const success = await agentLogin(formData.email, formData.password);
      if (success) {
        const state = location.state as LocationState;
        navigate(state?.from?.pathname || '/app/agent', { replace: true });
      } else {
        setError('Invalid email or password');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-xl text-[var(--text-primary)]">
              BookAnySpace
            </span>
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              Agent Sign In
            </h1>
            <p className="text-[var(--text-secondary)]">
              Sign in to manage your properties and track inquiries
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-error-50 text-error-600 text-sm border border-error-200">
                {error}
              </div>
            )}
            
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              leftIcon={<Mail className="w-4 h-4" />}
              required
              autoComplete="email"
            />
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-[var(--text-secondary)]">
                  Password
                </label>
                <a href="#" className="text-xs text-accent-600 hover:underline font-medium">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                leftIcon={<Lock className="w-4 h-4" />}
                required
                autoComplete="current-password"
              />
            </div>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-[var(--border-primary)] text-accent-600 focus:ring-0"
              />
              <span className="text-sm text-[var(--text-secondary)]">Remember me</span>
            </label>
            
            <Button type="submit" fullWidth loading={isLoading} className="mt-6">
              Sign In
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--border-primary)]" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[var(--bg-primary)] text-[var(--text-tertiary)]">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="secondary" fullWidth>
                <Chrome className="w-4 h-4 mr-2" />
                Google
              </Button>
              <Button variant="secondary" fullWidth>
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            </div>
          </div>

          <div className="mt-6 space-y-3 text-center text-sm">
            <div>
              <span className="text-[var(--text-secondary)]">Don't have an account? </span>
              <Link to="/agentsignup" className="text-accent-600 hover:underline font-medium">
                Create one
              </Link>
            </div>
            <div className="border-t border-[var(--border-primary)] pt-4">
              <span className="text-[var(--text-secondary)]">Looking to rent? </span>
              <Link to="/login" className="text-accent-600 hover:underline font-medium">
                Sign in as renter
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-800 via-accent-700 to-accent-900">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12 text-white">
          <div className="max-w-md text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent-500/20 flex items-center justify-center border-2 border-accent-500/50">
              <CheckCircle className="w-8 h-8 text-accent-200" />
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Welcome Back
            </h2>
            <p className="text-lg text-accent-100 leading-relaxed mb-8">
              Sign in to your agent dashboard and continue growing your real estate business with BookAnySpace.
            </p>
            
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent-500/10 border border-accent-500/20">
                <span className="text-accent-200 font-bold">📊</span>
                <span className="text-sm">View property analytics</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent-500/10 border border-accent-500/20">
                <span className="text-accent-200 font-bold">💬</span>
                <span className="text-sm">Manage inquiries</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent-500/10 border border-accent-500/20">
                <span className="text-accent-200 font-bold">📈</span>
                <span className="text-sm">Track earnings</span>
              </div>
            </div>

            <p className="text-xs text-accent-300 mt-8">
              Over 50,000 agents earning on BookAnySpace
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
