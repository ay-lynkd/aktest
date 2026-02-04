import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function NotFound() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const homePath = isAuthenticated ? '/app' : '/';

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-primary)]">
      <div className="text-center max-w-md">
        {/* 404 Display */}
        <div className="relative mb-8">
          <div className="text-9xl font-bold text-[var(--bg-tertiary)] select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-bold gradient-text">
              404
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-3">
          Page not found
        </h1>
        <p className="text-[var(--text-secondary)] mb-8">
          Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button 
            onClick={() => navigate(-1)}
            variant="secondary"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go back
          </Button>
          
          <Link to={homePath}>
            <Button>
              <Home className="w-4 h-4 mr-2" />
              {isAuthenticated ? 'Dashboard' : 'Home'}
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--border-primary)]">
          <p className="text-sm text-[var(--text-tertiary)] mb-4">
            Looking for something specific?
          </p>
          <Link 
            to={isAuthenticated ? '/app/search' : '/search'}
            className="inline-flex items-center gap-2 text-accent-600 hover:underline"
          >
            <Search className="w-4 h-4" />
            Search spaces
          </Link>
        </div>
      </div>
    </div>
  );
}
