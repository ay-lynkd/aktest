import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { WalletCard } from '../../components/ui/WalletCard';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { 
  mockAgentWallet, 
  mockAgentTransactions, 
  formatCurrency, 
  formatDate,
  type WalletTransaction 
} from '../../data/mockAgentOwner';
import { 
  ArrowUpRight, 
  Download, 
  Wallet, 
  TrendingUp, 
  TrendingDown,
  DollarSign
} from 'lucide-react';

export function AgentWallet() {
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [filter, setFilter] = useState<'all' | 'commission' | 'withdrawal'>('all');

  const filteredTransactions = mockAgentTransactions.filter(tx => 
    filter === 'all' || tx.type === filter
  );

  const columns = [
    {
      key: 'type',
      header: 'Type',
      render: (tx: WalletTransaction) => (
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            tx.type === 'commission' 
              ? 'bg-success-100 text-success-600' 
              : tx.type === 'withdrawal'
              ? 'bg-error-100 text-error-600'
              : 'bg-blue-100 text-blue-600'
          }`}>
            {tx.type === 'commission' ? <TrendingUp className="w-4 h-4" /> :
             tx.type === 'withdrawal' ? <TrendingDown className="w-4 h-4" /> :
             <DollarSign className="w-4 h-4" />}
          </div>
          <span className="text-sm font-medium text-[var(--text-primary)] capitalize">
            {tx.type}
          </span>
        </div>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      render: (tx: WalletTransaction) => (
        <span className="text-sm text-[var(--text-secondary)]">{tx.description}</span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (tx: WalletTransaction) => (
        <span className={`text-sm font-medium ${
          tx.amount > 0 ? 'text-success-600' : 'text-[var(--text-primary)]'
        }`}>
          {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (tx: WalletTransaction) => <StatusBadge status={tx.status} />,
    },
    {
      key: 'date',
      header: 'Date',
      render: (tx: WalletTransaction) => (
        <span className="text-sm text-[var(--text-secondary)]">{formatDate(tx.createdAt)}</span>
      ),
    },
  ];

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Withdrawal request for ${formatCurrency(parseFloat(withdrawAmount))} submitted!`);
    setWithdrawModalOpen(false);
    setWithdrawAmount('');
  };

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Wallet</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Manage your earnings and withdrawals
              </p>
            </div>
            <Button variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Download Statement
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Wallet Card */}
            <WalletCard 
              wallet={mockAgentWallet} 
              onWithdraw={() => setWithdrawModalOpen(true)}
              onViewHistory={() => {}}
              className="lg:col-span-1"
            />

            {/* Quick Stats */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-success-100 dark:bg-success-900/30 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-success-600" />
                  </div>
                  <span className="text-sm text-[var(--text-secondary)]">Total Earned</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {formatCurrency(mockAgentWallet.totalEarned)}
                </p>
              </div>

              <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-error-100 dark:bg-error-900/30 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-error-600" />
                  </div>
                  <span className="text-sm text-[var(--text-secondary)]">Total Withdrawn</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {formatCurrency(mockAgentWallet.totalWithdrawn)}
                </p>
              </div>

              <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-warning-100 dark:bg-warning-900/30 flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-warning-600" />
                  </div>
                  <span className="text-sm text-[var(--text-secondary)]">Pending</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {formatCurrency(mockAgentWallet.pendingAmount)}
                </p>
              </div>

              <div className="bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-primary)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-accent-600" />
                  </div>
                  <span className="text-sm text-[var(--text-secondary)]">Available</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {formatCurrency(mockAgentWallet.balance)}
                </p>
              </div>
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
            <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Transaction History</h2>
              <div className="flex bg-[var(--bg-tertiary)] rounded-lg p-1">
                {(['all', 'commission', 'withdrawal'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors capitalize ${
                      filter === f
                        ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <DataTable
              columns={columns}
              data={filteredTransactions}
              keyExtractor={(tx) => tx.id}
            />
          </div>
        </main>
      </div>

      {/* Withdraw Modal */}
      <Modal
        isOpen={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
        title="Request Withdrawal"
        description={`Available balance: ${formatCurrency(mockAgentWallet.balance)}`}
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setWithdrawModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleWithdraw}
              disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > mockAgentWallet.balance}
            >
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Request Withdrawal
            </Button>
          </div>
        }
      >
        <form onSubmit={handleWithdraw} className="space-y-4">
          <Input
            label="Amount"
            type="number"
            placeholder="0.00"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            leftIcon={<span className="text-[var(--text-tertiary)]">$</span>}
            required
          />
          <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
            <p className="text-sm font-medium text-[var(--text-primary)] mb-1">Withdrawal Method</p>
            <p className="text-sm text-[var(--text-secondary)]">Bank Transfer (Chase ****4532)</p>
          </div>
          <p className="text-xs text-[var(--text-tertiary)]">
            Withdrawals typically process within 2-3 business days.
          </p>
        </form>
      </Modal>
    </div>
  );
}
