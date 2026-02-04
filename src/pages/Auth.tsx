import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs, TabList, Tab, TabPanel } from '../components/ui/Tabs';
import { Mail, Lock, Phone, ArrowRight, Github, Chrome } from 'lucide-react';

export function Auth() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Signup form
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    navigate('/dashboard');
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    navigate('/dashboard');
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

          <Tabs defaultTab="login">
            <TabList className="mb-6">
              <Tab id="login">Log in</Tab>
              <Tab id="signup">Sign up</Tab>
            </TabList>

            <TabPanel id="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  leftIcon={<Lock className="w-4 h-4" />}
                  required
                />
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-[var(--border-secondary)]" />
                    <span className="text-[var(--text-secondary)]">Remember me</span>
                  </label>
                  <a href="#" className="text-accent-600 hover:underline">
                    Forgot password?
                  </a>
                </div>
                <Button type="submit" fullWidth loading={isLoading}>
                  Log in
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </TabPanel>

            <TabPanel id="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />
                <Input
                  label="Phone (optional)"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                  leftIcon={<Phone className="w-4 h-4" />}
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  leftIcon={<Lock className="w-4 h-4" />}
                  required
                />
                <p className="text-xs text-[var(--text-tertiary)]">
                  By signing up, you agree to our{' '}
                  <a href="#" className="text-accent-600 hover:underline">Terms</a> and{' '}
                  <a href="#" className="text-accent-600 hover:underline">Privacy Policy</a>.
                </p>
                <Button type="submit" fullWidth loading={isLoading}>
                  Create Account
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </TabPanel>
          </Tabs>

          <div className="mt-8">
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

            <div className="mt-6 grid grid-cols-2 gap-3">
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
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-900 to-accent-700">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12 text-white">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-4">
              Find the perfect space for anything
            </h2>
            <p className="text-lg text-accent-100">
              Join thousands of businesses and individuals who use BookAnySpace 
              to find and rent physical spaces of all types.
            </p>
            <div className="mt-8 flex gap-8">
              <div>
                <div className="text-3xl font-bold">10+</div>
                <div className="text-accent-200">Asset Types</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50K+</div>
                <div className="text-accent-200">Spaces</div>
              </div>
              <div>
                <div className="text-3xl font-bold">200+</div>
                <div className="text-accent-200">Cities</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
