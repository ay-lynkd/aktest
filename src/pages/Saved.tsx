import { useState } from 'react';

import { Sidebar } from '../components/layout/Sidebar';
import { UniversalAssetCard } from '../components/domain/UniversalAssetCard';
import { Chip } from '../components/ui/Chip';
import { EmptyState } from '../components/ui/EmptyState';
import { mockSavedAssets, allCategories } from '../data/mockAssets';
import type { AssetTypeValue } from '../types';
import { Trash2 } from 'lucide-react';

export function Saved() {
  const [selectedTypes, setSelectedTypes] = useState<AssetTypeValue[]>([]);
  
  const filteredAssets = selectedTypes.length > 0
    ? mockSavedAssets.filter(item => selectedTypes.includes(item.asset.type))
    : mockSavedAssets;

  const toggleType = (type: AssetTypeValue) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter(t => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <Sidebar className="hidden lg:flex" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">Saved Spaces</h1>
            <p className="text-[var(--text-secondary)] mt-1">
              {mockSavedAssets.length} spaces saved
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-sm text-[var(--text-secondary)] py-1">Filter by:</span>
            {allCategories.map(cat => (
              <Chip
                key={cat.type}
                label={cat.label}
                selected={selectedTypes.includes(cat.type)}
                onClick={() => toggleType(cat.type)}
              />
            ))}
          </div>

          {filteredAssets.length === 0 ? (
            <EmptyState
              icon="heart"
              title="No saved spaces"
              description={selectedTypes.length > 0 
                ? "No spaces match your selected filters."
                : "Start exploring and save spaces you're interested in."
              }
              action={{ label: 'Browse Spaces', onClick: () => {} }}
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAssets.map((saved) => (
                <div key={saved.id} className="relative group">
                  <UniversalAssetCard asset={saved.asset} />
                  <button 
                    className="absolute top-3 right-3 p-2 rounded-full bg-accent-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
