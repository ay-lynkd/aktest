import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { UniversalAssetCard } from '../components/domain/UniversalAssetCard';
import { FilterPanel } from '../components/domain/FilterPanel';
import { EmptyState } from '../components/ui/EmptyState';
import { QuickViewModal } from '../components/domain/QuickViewModal';
import { Button } from '../components/ui/Button';
import { Drawer } from '../components/ui/Drawer';
import { ListingCardSkeleton } from '../components/ui/Skeleton';
import { SegmentedControl } from '../components/ui/Tabs';
import { simulateSearch } from '../data/unifiedListings';
import type { AssetTypeValue, SearchFilters, Asset } from '../types';
import { Map, SlidersHorizontal, Grid3X3, List } from 'lucide-react';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMap, setShowMap] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [quickViewAsset, setQuickViewAsset] = useState<Asset | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  
  // Parse filters from URL
  const [filters, setFilters] = useState<SearchFilters>(() => ({
    query: searchParams.get('q') || undefined,
    location: searchParams.get('location') || undefined,
    types: searchParams.get('types')?.split(',') as AssetTypeValue[] || [],
    instantBook: searchParams.get('instantBook') === 'true',
  }));

  const [selectedTypes, setSelectedTypes] = useState<AssetTypeValue[]>(
    searchParams.get('types')?.split(',') as AssetTypeValue[] || []
  );

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.query) params.set('q', filters.query);
    if (filters.location) params.set('location', filters.location);
    if (selectedTypes.length > 0) params.set('types', selectedTypes.join(','));
    if (filters.instantBook) params.set('instantBook', 'true');
    setSearchParams(params);
  }, [filters, selectedTypes]);

  // Search query
  const { data: results = [], isLoading, error } = useQuery({
    queryKey: ['search', filters, selectedTypes],
    queryFn: () => simulateSearch({ ...filters, types: selectedTypes }),
  });

  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  const FilterContent = () => (
    <FilterPanel
      filters={filters}
      onChange={handleFilterChange}
      selectedTypes={selectedTypes}
      onTypesChange={setSelectedTypes}
      resultCount={results.length}
    />
  );

  const handleQuickView = (asset: any) => {
    setQuickViewAsset(asset);
  };

  const handleSave = (asset: any) => {
    setSavedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(asset.id)) {
        newSet.delete(asset.id);
      } else {
        newSet.add(asset.id);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen">
      {/* Controls Bar */}
      <div className="sticky top-16 z-30 bg-[var(--bg-primary)] border-b border-[var(--border-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Filters Button (Mobile) */}
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setFilterDrawerOpen(true)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {(selectedTypes.length > 0 || filters.instantBook) && (
                <span className="ml-2 w-5 h-5 rounded-full bg-accent-600 text-white text-xs flex items-center justify-center">
                  {selectedTypes.length + (filters.instantBook ? 1 : 0)}
                </span>
              )}
            </Button>

            {/* Results count */}
            <p className="text-sm text-[var(--text-secondary)] hidden sm:block">
              {isLoading ? 'Loading...' : `${results.length} spaces found`}
            </p>

            {/* View controls */}
            <div className="flex items-center gap-2">
              <SegmentedControl
                options={[
                  { value: 'grid', label: '', icon: <Grid3X3 className="w-4 h-4" /> },
                  { value: 'list', label: '', icon: <List className="w-4 h-4" /> },
                ]}
                value={viewMode}
                onChange={(v) => setViewMode(v as 'grid' | 'list')}
              />
              
              <Button
                variant={showMap ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setShowMap(!showMap)}
                className="hidden md:flex"
              >
                <Map className="w-4 h-4 mr-2" />
                {showMap ? 'Hide Map' : 'Show Map'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-36">
              <FilterContent />
            </div>
          </aside>

          {/* Results */}
          <div className={`flex-1 ${showMap ? 'hidden xl:block' : ''}`}>
            {isLoading ? (
              <div className={viewMode === 'grid' 
                ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6' 
                : 'space-y-4'
              }>
                <ListingCardSkeleton count={viewMode === 'grid' ? 6 : 4} />
              </div>
            ) : error ? (
              <EmptyState
                icon="file"
                title="Something went wrong"
                description="We couldn't load the search results. Please try again."
                action={{ label: 'Retry', onClick: () => window.location.reload() }}
              />
            ) : results.length === 0 ? (
              <EmptyState
                icon="search"
                title="No spaces found"
                description="Try adjusting your filters or search for a different location."
                action={{ label: 'Clear Filters', onClick: () => {
                  setFilters({});
                  setSelectedTypes([]);
                }}}
              />
            ) : (
              <div className={viewMode === 'grid' 
                ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6' 
                : 'space-y-4'
              }>
                {results.map(asset => (
                  <UniversalAssetCard 
                    key={asset.id} 
                    asset={asset}
                    variant={viewMode}
                    onQuickView={handleQuickView}
                    onSave={handleSave}
                    isSaved={savedIds.has(asset.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Map View */}
          {showMap && (
            <div className="hidden xl:block w-[45%] flex-shrink-0">
              <div className="sticky top-36 h-[calc(100vh-180px)] bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Map className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-3" />
                    <p className="text-[var(--text-secondary)]">Map View</p>
                    <p className="text-sm text-[var(--text-tertiary)]">
                      {results.length} spaces visible
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        asset={quickViewAsset}
        isOpen={!!quickViewAsset}
        onClose={() => setQuickViewAsset(null)}
        onSave={handleSave}
        isSaved={quickViewAsset ? savedIds.has(quickViewAsset.id) : false}
      />

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        title="Filters"
        position="left"
        size="md"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => {
              setFilters({});
              setSelectedTypes([]);
            }}>
              Clear All
            </Button>
            <Button fullWidth onClick={() => setFilterDrawerOpen(false)}>
              Show {results.length} Results
            </Button>
          </div>
        }
      >
        <FilterContent />
      </Drawer>
    </div>
  );
}
