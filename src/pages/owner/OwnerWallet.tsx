import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { WalletCard } from '../../components/ui/WalletCard';
import { OwnerSidebar } from '../../components/layout/OwnerSidebar';
import { MobileSidebar } from '../../components/layout/MobileSidebar';
import { 
  mockOwnerWallet, 
  mockOwnerTransactions, 
  formatCurrency, 
  formatDate,
  type WalletTransaction 
} from '../../data/mockAgentOwner';
import { 
  ArrowUpRight, 
  Download, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Building2,
  Menu
} from 'lucide-react';

export function OwnerWallet() {
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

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
      <OwnerSidebar className="hidden lg:flex" />
      <MobileSidebar 
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        role="owner"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center gap-4 lg:hidden mb-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-semibold text-[var(--text-primary)]">Wallet</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">Wallet</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                Manage your payouts and earnings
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
              wallet={mockOwnerWallet} 
              onWithdraw={() => setWithdrawModalOpen(true)}
              onViewHistory={() => {}}
              className="lg:col-span-1"
            />

            {/* Revenue Breakdown */}
            <div className="lg:col-span-2 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-6">Revenue Breakdown</h2>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="p-4 bg-[var(--bg-secondary)] rounded-xl">
                  <p className="text-sm text-[var(--text-secondary)] mb-1">Gross Booking Value</p>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{formatCurrency(84500)}</p>
                </div>
                <div className="p-4 bg-[var(--bg-secondary)] rounded-xl">
                  <p className="text-sm text-[var(--text-secondary)] mb-1">Net Earnings</p>
                  <p className="text-2xl font-bold text-success-600">{formatCurrency(72225)}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-[var(--border-primary)]">
                  <span className="text-sm text-[var(--text-secondary)]">Platform Fees (5%)</span>
                  <span className="text-sm font-medium text-error-600">-{formatCurrency(4225)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[var(--border-primary)]">
                  <span className="text-sm text-[var(--text-secondary)]">Agent Commissions</span>
                  <span className="text-sm font-medium text-error-600">-{formatCurrency(8050)}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-[var(--text-secondary)]">Refunds & Adjustments</span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">{formatCurrency(0)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payout Settings */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Payout Settings</h2>
              <Button variant="secondary" size="sm">Edit</Button>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--bg-tertiary)] flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[var(--text-tertiary)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--text-primary)]">Chase Bank</p>
                <p className="text-sm text-[var(--text-secondary)]">Checking Account ****4532</p>
              </div>
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)]">
            <div className="px-5 py-4 border-b border-[var(--border-primary)]">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Transaction History</h2>
            </div>
            <DataTable
              columns={columns}
              data={mockOwnerTransactions}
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
        description={`Available balance: ${formatCurrency(mockOwnerWallet.balance)}`}
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setWithdrawModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleWithdraw}
              disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > mockOwnerWallet.balance}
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
