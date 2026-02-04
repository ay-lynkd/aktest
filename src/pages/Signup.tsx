import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { signupSchema, type SignupFormData } from '../lib/validation';
import { Mail, Lock, User, ArrowRight, Github, Chrome, Eye, EyeOff } from 'lucide-react';

export function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const password = watch('password');

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    
    try {
      const success = await signup(data.name, data.email, data.password);
      if (success) {
        navigate('/app', { replace: true });
      }
    } catch {
      // Error is handled by auth context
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
              Create your account
            </h1>
            <p className="text-[var(--text-secondary)]">
              Start discovering and booking unique spaces today
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              leftIcon={<User className="w-4 h-4" />}
              error={errors.name?.message}
              {...register('name')}
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
              {...register('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4" />}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 hover:bg-black/5 rounded-full transition-colors"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 text-[var(--text-tertiary)]" />
                    ) : (
                      <Eye className="w-4 h-4 text-[var(--text-tertiary)]" />
                    )}
                  </button>
                }
                error={errors.password?.message}
                {...register('password')}
                aria-invalid={errors.password ? 'true' : 'false'}
              />
              {password && password.length > 0 && (
                <div className="mt-2 flex gap-1">
                  <div 
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      password.length >= 8 ? 'bg-success-500' : 'bg-error-300'
                    }`} 
                  />
                  <div 
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      /[A-Z]/.test(password) && /[a-z]/.test(password) 
                        ? 'bg-success-500' 
                        : 'bg-error-300'
                    }`} 
                  />
                  <div 
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      /[0-9]/.test(password) ? 'bg-success-500' : 'bg-error-300'
                    }`} 
                  />
                  <div 
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      password.length >= 12 ? 'bg-success-500' : 'bg-gray-200'
                    }`} 
                  />
                </div>
              )}
            </div>
            
            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="p-1 hover:bg-black/5 rounded-full transition-colors"
                  tabIndex={-1}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4 text-[var(--text-tertiary)]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[var(--text-tertiary)]" />
                  )}
                </button>
              }
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
              aria-invalid={errors.confirmPassword ? 'true' : 'false'}
            />
            
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="acceptTerms"
                {...register('acceptTerms')}
                className="mt-1 w-4 h-4 rounded border-[var(--border-primary)] text-accent-600 focus:ring-accent-500"
                aria-invalid={errors.acceptTerms ? 'true' : 'false'}
              />
              <label htmlFor="acceptTerms" className="text-sm text-[var(--text-secondary)]">
                I agree to the{' '}
                <Link to="/terms" className="text-accent-600 hover:underline">Terms of Service</Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-accent-600 hover:underline">Privacy Policy</Link>
              </label>
            </div>
            {errors.acceptTerms && (
              <p className="text-xs text-error-600" role="alert">{errors.acceptTerms.message}</p>
            )}
            
            <Button 
              type="submit" 
              fullWidth 
              loading={isLoading}
              className="mt-2"
            >
              Create Account
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="mt-8">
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

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="secondary" fullWidth type="button" aria-label="Sign up with Google">
                <Chrome className="w-4 h-4 mr-2" />
                Google
              </Button>
              <Button variant="secondary" fullWidth type="button" aria-label="Sign up with GitHub">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            </div>
          </div>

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
        <div className="absolute inset-0 bg-gradient-to-br from-accent-900 to-accent-700">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12 text-white">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-4">
              Join thousands of space seekers
            </h2>
            <p className="text-lg text-accent-100">
              Discover unique venues, offices, and spaces for any purpose.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
