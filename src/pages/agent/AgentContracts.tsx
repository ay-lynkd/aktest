import { useState } from 'react';

import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { EmptyState } from '../../components/ui/EmptyState';
import { mockContracts, formatDate, type Contract } from '../../data/mockAgentOwner';
import { Plus, Search, FileText, Upload, Download, Eye } from 'lucide-react';

export function AgentContracts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const filteredContracts = mockContracts.filter(contract => 
    contract.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contract.ownerName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    {
      key: 'title',
      header: 'Contract',
      render: (contract: Contract) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">{contract.title}</p>
            <p className="text-xs text-[var(--text-secondary)]">
              {contract.type === 'listing_agreement' ? 'Listing Agreement' :
               contract.type === 'commission_agreement' ? 'Commission Agreement' : 'Booking Contract'}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (contract: Contract) => (
        <span className="text-sm text-[var(--text-secondary)]">{contract.ownerName || '—'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (contract: Contract) => <StatusBadge status={contract.status} />,
    },
    {
      key: 'created',
      header: 'Created',
      render: (contract: Contract) => (
        <span className="text-sm text-[var(--text-secondary)]">{formatDate(contract.createdAt)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (contract: Contract) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Eye className="w-4 h-4" />
          </Button>
          {contract.documents.length > 0 && (
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Download className="w-4 h-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Contracts</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Manage listing agreements and contracts
              </p>
            </div>
            <Button onClick={() => setCreateModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Contract
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
              <Input
                placeholder="Search contracts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total', value: mockContracts.length },
              { label: 'Pending', value: mockContracts.filter(c => c.status === 'pending').length },
              { label: 'Signed', value: mockContracts.filter(c => c.status === 'signed').length },
              { label: 'Archived', value: mockContracts.filter(c => c.status === 'archived').length },
            ].map((stat) => (
              <div key={stat.label} className="bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border-primary)]">
                <p className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                <p className="text-sm text-[var(--text-secondary)]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          {filteredContracts.length > 0 ? (
            <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
              <DataTable
                columns={columns}
                data={filteredContracts}
                keyExtractor={(contract) => contract.id}
              />
            </div>
          ) : (
            <EmptyState
              icon="file"
              title="No contracts yet"
              description="Create your first contract to get started"
              action={{ label: 'Create Contract', onClick: () => setCreateModalOpen(true) }}
            />
          )}
        </main>
      </div>

      {/* Create Contract Modal */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Contract"
        description="Generate a new contract for an owner"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button>Create Contract</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Contract Type
            </label>
            <select className="w-full px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm">
              <option value="">Select type...</option>
              <option value="listing_agreement">Listing Agreement</option>
              <option value="commission_agreement">Commission Agreement</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Owner
            </label>
            <select className="w-full px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm">
              <option value="">Select owner...</option>
              <option value="owner_001">Sarah Johnson</option>
              <option value="owner_002">Michael Chen</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Attach Documents
            </label>
            <div className="border-2 border-dashed border-[var(--border-primary)] rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 text-[var(--text-tertiary)] mx-auto mb-2" />
              <p className="text-sm text-[var(--text-secondary)]">
                Drag and drop files here, or click to browse
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
