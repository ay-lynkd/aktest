import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';

import { Button } from '../ui/Button';
import { Search, MapPin, Clock } from 'lucide-react';

interface GlobalSearchBarProps {
  variant?: 'hero' | 'compact' | 'sticky';
  className?: string;
}

export function GlobalSearchBar({ variant = 'compact', className }: GlobalSearchBarProps) {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [query, setQuery] = useState('');
  const [duration, setDuration] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (query) params.set('q', query);
    if (duration) params.set('duration', duration);
    navigate(`/search?${params.toString()}`);
  };

  // Helper function for input box styles
  const inputBoxClass = cn(
    'flex-1 flex items-center gap-3 px-4 py-3 rounded-xl transition-colors cursor-pointer',
    'bg-transparent hover:bg-[var(--bg-secondary)]'
  );

  const dividerClass = 'hidden md:block w-px h-8 bg-[var(--border-primary)]';

  if (variant === 'hero') {
    return (
      <div 
        className={cn(
          'w-full max-w-4xl mx-auto rounded-2xl shadow-xl p-2',
          'bg-white dark:bg-[#262626]',
          'border border-[#e5e5e5] dark:border-[#404040]',
          className
        )}
        style={{
          backgroundColor: 'var(--bg-elevated, #ffffff)',
          borderColor: 'var(--border-primary, #e5e5e5)'
        }}
      >
        <div className="flex flex-col md:flex-row gap-2">
          {/* Location Input */}
          <div 
            className={inputBoxClass}
            style={{ backgroundColor: 'transparent' }}
          >
            <MapPin className="w-5 h-5 text-accent-600 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <input
                aria-label="Location"
                type="text"
                placeholder="City, area, or address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none border-0 p-0"
                style={{ 
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none'
                }}
              />
            </div>
          </div>
          
          <div className={dividerClass} style={{ backgroundColor: 'var(--border-primary, #e5e5e5)' }} />
          
          {/* What Input */}
          <div 
            className={inputBoxClass}
            style={{ backgroundColor: 'transparent' }}
          >
            <Search className="w-5 h-5 text-accent-600 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <input
                aria-label="What"
                type="text"
                placeholder="Hotels, offices, venues..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none border-0 p-0"
                style={{ 
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none'
                }}
              />
            </div>
          </div>
          
          <div className={dividerClass} style={{ backgroundColor: 'var(--border-primary, #e5e5e5)' }} />
          
          {/* Duration Select */}
          <div 
            className={inputBoxClass}
            style={{ backgroundColor: 'transparent' }}
          >
            <Clock className="w-5 h-5 text-accent-600 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <select
                aria-label="Duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] focus:outline-none cursor-pointer border-0 p-0 appearance-none"
                style={{ 
                  backgroundColor: 'transparent',
                  border: 'none',
                  outline: 'none'
                }}
              >
                <option value="">Any duration</option>
                <option value="hour">Hourly</option>
                <option value="day">Daily</option>
                <option value="week">Weekly</option>
                <option value="month">Monthly</option>
              </select>
            </div>
          </div>
          
          <Button 
            onClick={handleSearch}
            className="md:w-auto px-6 py-3 rounded-xl"
          >
            <Search className="w-5 h-5 md:mr-2" />
            <span className="hidden md:inline">Search</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={cn(
        'flex items-center gap-2 rounded-xl p-2',
        'bg-white dark:bg-[#262626]',
        'border border-[#e5e5e5] dark:border-[#404040]',
        variant === 'sticky' && 'shadow-lg',
        className
      )}
      style={{
        backgroundColor: 'var(--bg-elevated, #ffffff)',
        borderColor: 'var(--border-primary, #e5e5e5)'
      }}
    >
      <div className="flex-1 flex items-center gap-2 px-3">
        <MapPin className="w-4 h-4 text-[var(--text-tertiary)] flex-shrink-0" />
        <input
          type="text"
          placeholder="Where"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none border-0 p-0"
          style={{ 
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none'
          }}
        />
      </div>
      
      <div 
        className="w-px h-6" 
        style={{ backgroundColor: 'var(--border-primary, #e5e5e5)' }} 
      />
      
      <div className="flex-1 flex items-center gap-2 px-3">
        <Search className="w-4 h-4 text-[var(--text-tertiary)] flex-shrink-0" />
        <input
          type="text"
          placeholder="What"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none border-0 p-0"
          style={{ 
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none'
          }}
        />
      </div>
      
      <Button onClick={handleSearch} size="sm">
        <Search className="w-4 h-4" />
      </Button>
    </div>
  );
}
