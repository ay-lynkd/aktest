import { useState, createContext, useContext } from 'react';
import { cn } from '../../utils/cn';

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tabs components must be used within Tabs');
  return context;
}

// Tabs Container
interface TabsProps {
  children: React.ReactNode;
  defaultTab: string;
  className?: string;
}

export function Tabs({ children, defaultTab, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={cn('w-full', className)}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

// Tab List
interface TabListProps {
  children: React.ReactNode;
  className?: string;
}

export function TabList({ children, className }: TabListProps) {
  return (
    <div className={cn('flex gap-1 border-b border-[var(--border-primary)]', className)}>
      {children}
    </div>
  );
}

// Tab
interface TabProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function Tab({ id, children, className }: TabProps) {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === id;
  
  return (
    <button
      onClick={() => setActiveTab(id)}
      className={cn(
        'px-4 py-2.5 text-sm font-medium transition-all duration-200 border-b-2 -mb-px',
        isActive 
          ? 'border-accent-600 text-accent-600' 
          : 'border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]',
        className
      )}
    >
      {children}
    </button>
  );
}

// Tab Panel
interface TabPanelProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function TabPanel({ id, children, className }: TabPanelProps) {
  const { activeTab } = useTabs();
  
  if (activeTab !== id) return null;
  
  return (
    <div className={cn('pt-4', className)}>
      {children}
    </div>
  );
}

// Segmented Control (Alternative to Tabs)
interface SegmentedControlProps {
  options: { value: string; label: string; icon?: React.ReactNode }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SegmentedControl({ 
  options, 
  value, 
  onChange, 
  className 
}: SegmentedControlProps) {
  return (
    <div className={cn(
      'inline-flex p-1 bg-[var(--bg-tertiary)] rounded-lg',
      className
    )}>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200',
            value === opt.value
              ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
              : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
          )}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}
