import { useState } from 'react';
import { cn } from '../../utils/cn';
// import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { getCategoryConfig, allCategories } from '../../data/categoryConfig';
import type { AssetTypeValue, SearchFilters, FilterSchema } from '../../types';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';

interface FilterPanelProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  selectedTypes: AssetTypeValue[];
  onTypesChange: (types: AssetTypeValue[]) => void;
  resultCount?: number;
  className?: string;
}

export function FilterPanel({
  filters,
  onChange,
  selectedTypes,
  onTypesChange,
  resultCount = 0,
  className,
}: FilterPanelProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    price: true,
    type: true,
  });

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTypeToggle = (type: AssetTypeValue) => {
    if (selectedTypes.includes(type)) {
      onTypesChange(selectedTypes.filter(t => t !== type));
    } else {
      onTypesChange([...selectedTypes, type]);
    }
  };

  const handleClearAll = () => {
    onChange({});
    onTypesChange([]);
  };

  const hasActiveFilters = selectedTypes.length > 0 || 
    filters.priceMin !== undefined || 
    filters.priceMax !== undefined ||
    filters.instantBook;

  // Get combined filter schema from selected types
  const getCombinedFilterSchema = (): FilterSchema[] => {
    if (selectedTypes.length === 0) return [];
    if (selectedTypes.length === 1) {
      return getCategoryConfig(selectedTypes[0]).filterSchema;
    }
    // Merge filters from multiple types (simplified)
    const allFilters = selectedTypes.flatMap(t => getCategoryConfig(t).filterSchema);
    // Deduplicate by key
    const seen = new Set<string>();
    return allFilters.filter(f => {
      if (seen.has(f.key)) return false;
      seen.add(f.key);
      return true;
    });
  };

  const customFilters = getCombinedFilterSchema();

  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[var(--text-secondary)]" />
          <span className="font-medium text-[var(--text-primary)]">Filters</span>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleClearAll}>
            <X className="w-3.5 h-3.5 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Result count */}
      <p className="text-sm text-[var(--text-tertiary)]">
        {resultCount} {resultCount === 1 ? 'result' : 'results'}
      </p>

      {/* Asset Types */}
      <div className="border-b border-[var(--border-primary)] pb-4">
        <button 
          onClick={() => toggleSection('type')}
          className="flex items-center justify-between w-full py-2"
        >
          <span className="font-medium text-sm text-[var(--text-primary)]">Asset Type</span>
          <ChevronDown className={cn(
            'w-4 h-4 text-[var(--text-tertiary)] transition-transform',
            expandedSections.type && 'rotate-180'
          )} />
        </button>
        
        {expandedSections.type && (
          <div className="flex flex-wrap gap-2 mt-2">
            {allCategories.map(cat => (
              <Chip
                key={cat.type}
                label={cat.label}
                selected={selectedTypes.includes(cat.type)}
                onClick={() => handleTypeToggle(cat.type)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-b border-[var(--border-primary)] pb-4">
        <button 
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full py-2"
        >
          <span className="font-medium text-sm text-[var(--text-primary)]">Price Range</span>
          <ChevronDown className={cn(
            'w-4 h-4 text-[var(--text-tertiary)] transition-transform',
            expandedSections.price && 'rotate-180'
          )} />
        </button>
        
        {expandedSections.price && (
          <div className="space-y-3 mt-2">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[var(--text-tertiary)] mb-1">Min ($)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={filters.priceMin ?? ''}
                  onChange={(e) => {
                    const value = e.target.value;
                    onChange({ 
                      ...filters, 
                      priceMin: value === '' ? undefined : Number(value)
                    });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-accent-500"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-tertiary)] mb-1">Max ($)</label>
                <input
                  type="number"
                  placeholder="∞"
                  value={filters.priceMax ?? ''}
                  onChange={(e) => {
                    const value = e.target.value;
                    onChange({ 
                      ...filters, 
                      priceMax: value === '' ? undefined : Number(value)
                    });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Instant Book */}
      <div className="flex items-center justify-between py-2">
        <div>
          <span className="font-medium text-sm text-[var(--text-primary)]">Instant Book</span>
          <p className="text-xs text-[var(--text-tertiary)]">Book immediately without approval</p>
        </div>
        <button
          onClick={() => onChange({ ...filters, instantBook: !filters.instantBook })}
          className={cn(
            'w-11 h-6 rounded-full transition-colors relative',
            filters.instantBook ? 'bg-accent-600' : 'bg-[var(--bg-tertiary)]'
          )}
        >
          <span className={cn(
            'absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform',
            filters.instantBook && 'translate-x-5'
          )} />
        </button>
      </div>

      {/* Dynamic Filters based on selected types */}
      {customFilters.length > 0 && (
        <div className="border-t border-[var(--border-primary)] pt-4">
          <p className="text-xs font-medium text-[var(--text-secondary)] mb-3 uppercase tracking-wide">
            {selectedTypes.length === 1 ? 'Specific Filters' : 'Common Filters'}
          </p>
          <div className="space-y-4">
            {customFilters.slice(0, 4).map(filter => (
              <div key={filter.key}>
                <label className="text-sm font-medium text-[var(--text-primary)] mb-2 block">
                  {filter.label}
                </label>
                {filter.type === 'boolean' ? (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded border-[var(--border-secondary)] text-accent-600 focus:ring-accent-500"
                      checked={filters.customFilters?.[filter.key] as boolean || false}
                      onChange={(e) => onChange({
                        ...filters,
                        customFilters: { ...filters.customFilters, [filter.key]: e.target.checked }
                      })}
                    />
                    <span className="text-sm text-[var(--text-secondary)]">Yes</span>
                  </label>
                ) : filter.type === 'select' && filter.options ? (
                  <select
                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border-secondary)] rounded-lg px-3 py-2 text-sm"
                    value={(filters.customFilters?.[filter.key] as string) || ''}
                    onChange={(e) => onChange({
                      ...filters,
                      customFilters: { ...filters.customFilters, [filter.key]: e.target.value }
                    })}
                  >
                    <option value="">Any</option>
                    {filter.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
