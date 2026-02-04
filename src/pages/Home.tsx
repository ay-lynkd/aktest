import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { GlobalSearchBar } from '../components/domain/GlobalSearchBar';
import { CategoryTileGrid } from '../components/domain/CategoryTileGrid';
import { UniversalAssetCard } from '../components/domain/UniversalAssetCard';
import { ListingCardSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { getFeaturedAssets, mockAssets } from '../data/unifiedListings';
import { MapPin, TrendingUp, Building2, ArrowRight, Sparkles } from 'lucide-react';

export function Home() {
  const { data: featuredAssets, isLoading } = useQuery({
    queryKey: ['featuredAssets'],
    queryFn: getFeaturedAssets,
  });

  // Get assets for "Near you" section
  const nearbyAssets = mockAssets.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent-900 via-accent-800 to-accent-950 text-white overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-accent-950/50" />
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-accent-300" />
              <span className="text-sm font-medium text-accent-100">Universal Space Marketplace</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-fade-in">
              Book Any Space.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-200 to-accent-400">
                Any Purpose.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-accent-100/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              The universal marketplace for physical spaces. Hotels, offices, venues, warehouses, 
              billboards, land — all in one platform.
            </p>
            
            <div className="animate-slide-up">
              <GlobalSearchBar variant="hero" />
            </div>
            
            {/* Stats */}
            <div className="flex justify-center gap-8 md:gap-16 mt-12 pt-8 border-t border-white/10">
              <div className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-200">10+</div>
                <div className="text-sm text-accent-200 mt-1">Asset Types</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-200">50K+</div>
                <div className="text-sm text-accent-200 mt-1">Spaces Listed</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-200">200+</div>
                <div className="text-sm text-accent-200 mt-1">Cities</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-secondary)] to-transparent" />
      </section>

      {/* Use Case Shortcuts */}
      <section className="py-16 lg:py-20 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
              What are you looking for?
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              Browse spaces by your specific needs — from quick stays to long-term commercial rentals
            </p>
          </div>
          <CategoryTileGrid variant="useCases" />
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2">
                Browse by Category
              </h2>
              <p className="text-[var(--text-secondary)]">
                Explore all types of spaces available for rent
              </p>
            </div>
            <Button variant="secondary" className="hidden sm:flex">
              View all categories
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <CategoryTileGrid />
        </div>
      </section>

      {/* Featured Assets */}
      <section className="py-16 lg:py-20 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent-100 dark:bg-accent-900/30">
                <TrendingUp className="w-5 h-5 text-accent-600" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                  Featured Spaces
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                  Hand-picked premium listings
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              View all
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              <ListingCardSkeleton count={4} />
            ) : (
              featuredAssets?.slice(0, 4).map((asset, index) => (
                <div 
                  key={asset.id} 
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <UniversalAssetCard asset={asset} />
                </div>
              ))
            )}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Button variant="secondary">
              View all featured
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Near You Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
              <MapPin className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                Near You
              </h2>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Spaces available in your area
              </p>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nearbyAssets.map((asset, index) => (
              <div 
                key={asset.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <UniversalAssetCard asset={asset} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Business Section */}
      <section className="py-16 lg:py-20 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-base-900 via-base-800 to-accent-900 p-8 md:p-12 lg:p-16 text-white">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="max-w-xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-6">
                  <Building2 className="w-4 h-4 text-accent-300" />
                  <span className="text-sm font-medium text-accent-100">For Business</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
                  List your space on BookAnySpace
                </h2>
                <p className="text-base-300 text-lg leading-relaxed mb-8">
                  Reach thousands of potential renters. From warehouses to billboards, 
                  turn your idle assets into revenue streams.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/ownersignup">
                    <Button size="lg" className="shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/30">
                      List Your Space
                    </Button>
                  </Link>
                  <Button variant="secondary" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                    Learn More
                  </Button>
                </div>
              </div>
              
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4 lg:gap-6">
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 text-center">
                  <div className="text-3xl font-bold mb-1">$2M+</div>
                  <div className="text-sm text-white/70">Host Earnings</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 text-center">
                  <div className="text-3xl font-bold mb-1">98%</div>
                  <div className="text-sm text-white/70">Satisfaction</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 text-center">
                  <div className="text-3xl font-bold mb-1">24h</div>
                  <div className="text-sm text-white/70">Avg. Booking</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 text-center">
                  <div className="text-3xl font-bold mb-1">0%</div>
                  <div className="text-sm text-white/70">Listing Fee</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-[var(--border-primary)] bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/30">
                  <span className="text-white font-bold text-xl">B</span>
                </div>
                <span className="font-bold text-xl text-[var(--text-primary)]">
                  BookAnySpace
                </span>
              </div>
              <p className="text-[var(--text-secondary)] mb-6 max-w-sm">
                The universal marketplace for physical spaces. Find and book hotels, offices, venues, 
                warehouses, and more — all in one platform.
              </p>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'Instagram', 'Facebook'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-secondary)] hover:bg-accent-100 hover:text-accent-600 transition-colors"
                    aria-label={social}
                  >
                    <span className="text-xs font-bold">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Discover</h3>
              <ul className="space-y-3 text-sm">
                {['All Spaces', 'Map Search', 'Categories', 'Near Me', 'New Listings'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[var(--text-secondary)] hover:text-accent-600 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Host</h3>
              <ul className="space-y-3 text-sm">
                {['List Space', 'Host Resources', 'Pricing', 'Insurance', 'Success Stories'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[var(--text-secondary)] hover:text-accent-600 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Support</h3>
              <ul className="space-y-3 text-sm">
                {['Help Center', 'Safety', 'Cancellation', 'Contact Us', 'Feedback'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[var(--text-secondary)] hover:text-accent-600 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-[var(--border-primary)] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-tertiary)]">
              © 2024 BookAnySpace. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
