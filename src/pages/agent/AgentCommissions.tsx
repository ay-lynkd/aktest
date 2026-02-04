import { useState } from 'react';

import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { 
  mockCommissionItems, 
  formatCurrency, 
  formatDate,
  type CommissionItem 
} from '../../data/mockAgentOwner';
import { useAuth } from '../../contexts/AuthContext';
import { Info, TrendingUp } from 'lucide-react';

export function AgentCommissions() {
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'paid'>('all');

  const filteredCommissions = mockCommissionItems.filter(item => 
    statusFilter === 'all' || item.status === statusFilter
  );

  const totalCommission = mockCommissionItems
    .filter(c => c.status === 'paid')
    .reduce((sum, c) => sum + c.commissionAmount, 0);

  const pendingCommission = mockCommissionItems
    .filter(c => c.status === 'pending')
    .reduce((sum, c) => sum + c.commissionAmount, 0);

  const columns = [
    {
      key: 'listing',
      header: 'Listing',
      render: (item: CommissionItem) => (
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{item.listingTitle}</p>
          <p className="text-xs text-[var(--text-secondary)]">{item.ownerName}</p>
        </div>
      ),
    },
    {
      key: 'gross',
      header: 'Gross Amount',
      render: (item: CommissionItem) => (
        <span className="text-sm text-[var(--text-primary)]">{formatCurrency(item.grossAmount)}</span>
      ),
    },
    {
      key: 'fees',
      header: 'Platform Fee',
      render: (item: CommissionItem) => (
        <span className="text-sm text-[var(--text-secondary)]">-{formatCurrency(item.platformFee)}</span>
      ),
    },
    {
      key: 'rate',
      header: 'Rate',
      render: (item: CommissionItem) => (
        <span className="text-sm text-[var(--text-secondary)]">{item.commissionRate}%</span>
      ),
    },
    {
      key: 'commission',
      header: 'Commission',
      render: (item: CommissionItem) => (
        <span className="text-sm font-medium text-success-600">
          {formatCurrency(item.commissionAmount)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: CommissionItem) => <StatusBadge status={item.status} />,
    },
    {
      key: 'date',
      header: 'Date',
      render: (item: CommissionItem) => (
        <span className="text-sm text-[var(--text-secondary)]">{formatDate(item.createdAt)}</span>
      ),
    },
  ];

  const defaultRate = user?.commissionPlan?.defaultRate || 10;
  const overrides = user?.commissionPlan?.overrides || {};

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Commissions</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Track your commission earnings
              </p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Commission Plan Card */}
          <div className="bg-gradient-to-r from-accent-600 to-accent-700 rounded-xl p-6 text-white mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold mb-1">Your Commission Plan</h2>
                <p className="text-accent-100 text-sm">Default rate: {defaultRate}% on all bookings</p>
                {Object.keys(overrides).length > 0 && (
                  <div className="mt-2 text-sm text-accent-100">
                    Overrides: {Object.entries(overrides).map(([type, rate]) => `${type}: ${rate}%`).join(', ')}
                  </div>
                )}
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{defaultRate}%</p>
                <p className="text-sm text-accent-100">Base Rate</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-success-100 dark:bg-success-900/30 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-success-600" />
                </div>
                <span className="text-sm text-[var(--text-secondary)]">Total Earned</span>
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{formatCurrency(totalCommission)}</p>
            </div>

            <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-warning-100 dark:bg-warning-900/30 flex items-center justify-center">
                  <Info className="w-5 h-5 text-warning-600" />
                </div>
                <span className="text-sm text-[var(--text-secondary)]">Pending</span>
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{formatCurrency(pendingCommission)}</p>
            </div>

            <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-accent-600" />
                </div>
                <span className="text-sm text-[var(--text-secondary)]">This Month</span>
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{formatCurrency(630)}</p>
            </div>
          </div>

          {/* Filter */}
          <div className="flex bg-[var(--bg-tertiary)] rounded-lg p-1 mb-6 w-fit">
            {(['all', 'pending', 'paid'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
                  statusFilter === f
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
            <DataTable
              columns={columns}
              data={filteredCommissions}
              keyExtractor={(item) => item.id}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
