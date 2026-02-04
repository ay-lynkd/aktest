import { useState } from 'react';

import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { mockOwners, formatDate, type Owner } from '../../data/mockAgentOwner';
import { Plus, Search, Mail, User, Building2 } from 'lucide-react';

export function AgentOwners() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');

  const filteredOwners = mockOwners.filter(owner => {
    const matchesSearch = owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         owner.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || owner.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: 'name',
      header: 'Owner',
      render: (owner: Owner) => (
        <div className="flex items-center gap-3">
          {owner.avatar ? (
            <img src={owner.avatar} alt={owner.name} className="w-10 h-10 rounded-full" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center">
              <User className="w-5 h-5 text-[var(--text-tertiary)]" />
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">{owner.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">{owner.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'company',
      header: 'Company',
      render: (owner: Owner) => (
        <span className="text-sm text-[var(--text-secondary)]">
          {owner.companyName || '—'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (owner: Owner) => (
        <StatusBadge status={owner.status === 'approved' ? 'connected' : owner.status} />
      ),
    },
    {
      key: 'listings',
      header: 'Listings',
      render: (owner: Owner) => (
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[var(--text-tertiary)]" />
          <span className="text-sm text-[var(--text-primary)]">{owner.listingsCount}</span>
        </div>
      ),
    },
    {
      key: 'joined',
      header: 'Joined',
      render: (owner: Owner) => (
        <span className="text-sm text-[var(--text-secondary)]">
          {owner.joinedAt ? formatDate(owner.joinedAt) : formatDate(owner.invitedAt)}
        </span>
      ),
    },
  ];

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock invite
    setInviteModalOpen(false);
    setInviteEmail('');
    setInviteName('');
    alert('Invitation sent!');
  };

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Owners</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Manage your owner connections
              </p>
            </div>
            <Button onClick={() => setInviteModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Invite Owner
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
              <Input
                placeholder="Search owners..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm"
            >
              <option value="all">All Status</option>
              <option value="invited">Invited</option>
              <option value="pending">Pending</option>
              <option value="approved">Connected</option>
            </select>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total', value: mockOwners.length },
              { label: 'Connected', value: mockOwners.filter(o => o.status === 'approved').length },
              { label: 'Pending', value: mockOwners.filter(o => o.status === 'pending').length },
              { label: 'Invited', value: mockOwners.filter(o => o.status === 'invited').length },
            ].map((stat) => (
              <div key={stat.label} className="bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border-primary)]">
                <p className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                <p className="text-sm text-[var(--text-secondary)]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
            <DataTable
              columns={columns}
              data={filteredOwners}
              keyExtractor={(owner) => owner.id}
              onRowClick={(owner) => window.location.href = `/app/agent/owners/${owner.id}`}
            />
          </div>
        </main>
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
        title="Invite Owner"
        description="Send an invitation to a property owner to connect with you"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setInviteModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleInvite}>
              <Mail className="w-4 h-4 mr-2" />
              Send Invitation
            </Button>
          </div>
        }
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <Input
            label="Owner Name"
            placeholder="John Doe"
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            required
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="owner@example.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
          />
          <p className="text-sm text-[var(--text-tertiary)]">
            An email invitation will be sent to this address. They'll need to accept to connect with you.
          </p>
        </form>
      </Modal>
    </div>
  );
}
