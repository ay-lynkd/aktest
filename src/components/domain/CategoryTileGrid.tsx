import { useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { allCategories, useCaseShortcuts } from '../../data/categoryConfig';
import { 
  Building2, Home, Users, Store, PartyPopper, Warehouse, 
  Car, PanelTop, Mountain, Video, Briefcase, Megaphone, Calendar, Camera
} from 'lucide-react';
import type { AssetTypeValue } from '../../types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2, Home, Users, Store, PartyPopper, Warehouse, 
  Car, PanelTop, Mountain, Video, Briefcase, Megaphone, Calendar, Camera
};

interface CategoryTileGridProps {
  variant?: 'categories' | 'useCases';
  onSelect?: (type: AssetTypeValue) => void;
  selectedTypes?: AssetTypeValue[];
  className?: string;
}

export function CategoryTileGrid({ 
  variant = 'categories',
  onSelect,
  selectedTypes = [],
  className,
}: CategoryTileGridProps) {
  const navigate = useNavigate();
  
  const handleCategoryClick = (type: AssetTypeValue) => {
    if (onSelect) {
      onSelect(type);
    } else {
      navigate(`/search?types=${type}`);
    }
  };

  const handleUseCaseClick = (types: AssetTypeValue[]) => {
    navigate(`/search?types=${types.join(',')}`);
  };

  if (variant === 'useCases') {
    return (
    <div className={cn('grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4', className)}>
      {useCaseShortcuts.map((useCase) => {
          const Icon = iconMap[useCase.icon] || Building2;
          return (
            <button
              key={useCase.id}
              onClick={() => handleUseCaseClick(useCase.types.filter(Boolean) as AssetTypeValue[])}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-primary)]
                         hover:border-accent-500 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center
                            group-hover:scale-110 transition-transform duration-200">
                <Icon className="w-6 h-6 text-accent-600 dark:text-accent-400" />
              </div>
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {useCase.label}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3', className)}>
      {allCategories.map((category) => {
        const Icon = iconMap[category.icon] || Building2;
        const isSelected = selectedTypes.includes(category.type);
        
        return (
          <button
            key={category.type}
            onClick={() => handleCategoryClick(category.type)}
            className={cn(
              'flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200 group',
              isSelected
                ? 'bg-accent-50 border-accent-500 dark:bg-accent-900/20'
                : 'bg-[var(--bg-elevated)] border-[var(--border-primary)] hover:border-accent-500/50'
            )}
          >
            <div className={cn(
              'w-10 h-10 rounded-lg flex items-center justify-center transition-colors',
              isSelected
                ? 'bg-accent-100 dark:bg-accent-800'
                : 'bg-[var(--bg-tertiary)] group-hover:bg-accent-50 dark:group-hover:bg-accent-900/30'
            )}>
              <Icon className={cn(
                'w-5 h-5',
                isSelected 
                  ? 'text-accent-600 dark:text-accent-400' 
                  : 'text-[var(--text-tertiary)] group-hover:text-accent-600'
              )} />
            </div>
            <span className={cn(
              'text-xs font-medium text-center',
              isSelected ? 'text-accent-700 dark:text-accent-300' : 'text-[var(--text-secondary)]'
            )}>
              {category.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
