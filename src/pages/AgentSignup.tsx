import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, User, Building2, ArrowRight, Github, Chrome, CheckCircle } from 'lucide-react';

export function AgentSignup() {
  const navigate = useNavigate();
  const { agentSignup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [agentType, setAgentType] = useState<'individual' | 'company' | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!agentType) {
      setError('Please select an account type');
      return;
    }
    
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
      const success = await agentSignup(
        formData.name,
        formData.email,
        formData.password,
        agentType,
        formData.businessName,
        formData.phone
      );
      if (success) {
        navigate('/app/agent', { replace: true });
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
              Become a Space Agent
            </h1>
            <p className="text-[var(--text-secondary)]">
              List your properties and earn by connecting renters with unique spaces
            </p>
          </div>

          {/* Account Type Selection */}
          <div className="mb-6 space-y-3">
            <label className="block text-sm font-medium text-[var(--text-secondary)]">
              Account Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setAgentType('individual')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  agentType === 'individual'
                    ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20'
                    : 'border-[var(--border-primary)] hover:border-accent-300'
                }`}
              >
                <User className={`w-5 h-5 mb-2 ${agentType === 'individual' ? 'text-accent-600' : 'text-[var(--text-tertiary)]'}`} />
                <div className="text-sm font-semibold text-[var(--text-primary)]">Individual</div>
                <div className="text-xs text-[var(--text-tertiary)] mt-1">Solo agent</div>
              </button>
              
              <button
                onClick={() => setAgentType('company')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  agentType === 'company'
                    ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20'
                    : 'border-[var(--border-primary)] hover:border-accent-300'
                }`}
              >
                <Building2 className={`w-5 h-5 mb-2 ${agentType === 'company' ? 'text-accent-600' : 'text-[var(--text-tertiary)]'}`} />
                <div className="text-sm font-semibold text-[var(--text-primary)]">Company</div>
                <div className="text-xs text-[var(--text-tertiary)] mt-1">Business</div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-error-50 text-error-600 text-sm">
                {error}
              </div>
            )}
            
            <Input
              label={agentType === 'company' ? 'Contact Person Name' : 'Full Name'}
              type="text"
              placeholder={agentType === 'company' ? 'John Doe' : 'John Doe'}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              leftIcon={<User className="w-4 h-4" />}
              required
            />
            
            {agentType === 'company' && (
              <Input
                label="Business Name"
                type="text"
                placeholder="Your Company Inc."
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                leftIcon={<Building2 className="w-4 h-4" />}
                required
              />
            )}
            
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
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                <CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                <span>Instant property listing</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                <span>Direct buyer connections</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" />
                <span>24/7 agent support</span>
              </div>
            </div>
            
            <p className="text-xs text-[var(--text-tertiary)]">
              By signing up, you agree to our{' '}
              <a href="#" className="text-accent-600 hover:underline">Terms</a> and{' '}
              <a href="#" className="text-accent-600 hover:underline">Privacy Policy</a>.
            </p>
            
            <Button type="submit" fullWidth loading={isLoading}>
              Create Agent Account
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
                  Or sign up with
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

          <div className="mt-6 text-center text-sm">
            <span className="text-[var(--text-secondary)]">Already have an account? </span>
            <Link to="/agentlogin" className="text-accent-600 hover:underline font-medium">
              Sign in
            </Link>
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
            <Building2 className="w-16 h-16 mx-auto mb-6 text-accent-200" />
            <h2 className="text-4xl font-bold mb-4">
              Grow Your Business
            </h2>
            <p className="text-lg text-accent-100 leading-relaxed mb-8">
              Join thousands of agents earning money by listing spaces on BookAnySpace. 
              From warehouses to billboards, reach qualified renters instantly.
            </p>
            
            <div className="space-y-4 text-left">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-200 font-bold">1</span>
                </div>
                <div>
                  <div className="font-semibold">Zero Setup Fees</div>
                  <div className="text-sm text-accent-200">List unlimited spaces</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-200 font-bold">2</span>
                </div>
                <div>
                  <div className="font-semibold">Direct Connections</div>
                  <div className="text-sm text-accent-200">Get qualified renters</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-200 font-bold">3</span>
                </div>
                <div>
                  <div className="font-semibold">Secure Payments</div>
                  <div className="text-sm text-accent-200">Get paid every month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
