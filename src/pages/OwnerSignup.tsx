import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, User, Building2, ArrowRight, Home, Wallet, Shield } from 'lucide-react';

export function OwnerSignup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Signup as owner role
      const success = await signup(formData.name, formData.email, formData.password, 'owner');
      if (success) {
        navigate('/app/owner', { replace: true });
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
              Become a Host
            </h1>
            <p className="text-[var(--text-secondary)]">
              List your property and start earning from renters worldwide
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-error-50 text-error-600 text-sm">
                {error}
              </div>
            )}
            
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              leftIcon={<User className="w-4 h-4" />}
              required
            />
            
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              leftIcon={<Lock className="w-4 h-4" />}
              helper="At least 6 characters"
              required
            />
            
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              leftIcon={<Lock className="w-4 h-4" />}
              required
            />
            
            <div className="pt-2 space-y-2">
              <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <Home className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                <span>List unlimited properties</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <Wallet className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                <span>Set your own prices</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <Shield className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                <span>$1M host protection insurance</span>
              </div>
            </div>
            
            <p className="text-xs text-[var(--text-tertiary)]">
              By signing up, you agree to our{' '}
              <Link to="/terms" className="text-accent-600 hover:underline">Terms</Link> and{' '}
              <Link to="/privacy" className="text-accent-600 hover:underline">Privacy Policy</Link>.
            </p>
            
            <Button 
              type="submit" 
              fullWidth 
              loading={isLoading}
              className="mt-2"
            >
              Become a Host
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--text-secondary)]">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-600 hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-900 via-accent-800 to-accent-950">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12 text-white">
          <div className="max-w-md">
            <Building2 className="w-16 h-16 mb-6 text-accent-300" />
            <h2 className="text-4xl font-bold mb-4">
              Turn Your Space Into Income
            </h2>
            <p className="text-lg text-accent-200 leading-relaxed mb-8">
              Join thousands of hosts earning money by renting out their spaces on BookAnySpace.
              From spare rooms to warehouses, every space has value.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-1">$2M+</div>
                <div className="text-sm text-accent-200">Host Earnings</div>
              </div>
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-1">50K+</div>
                <div className="text-sm text-accent-200">Active Hosts</div>
              </div>
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-1">98%</div>
                <div className="text-sm text-accent-200">Satisfaction</div>
              </div>
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-1">0%</div>
                <div className="text-sm text-accent-200">Listing Fee</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
