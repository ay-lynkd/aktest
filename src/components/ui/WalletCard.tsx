import { cn } from '../../utils/cn';
import { Button } from './Button';
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export interface WalletSummary {
  balance: number;
  currency: string;
  pendingAmount: number;
  totalEarned: number;
  totalWithdrawn: number;
  thisMonthChange?: number;
}

interface WalletCardProps {
  wallet: WalletSummary;
  onWithdraw?: () => void;
  onViewHistory?: () => void;
  className?: string;
}

export function WalletCard({ wallet, onWithdraw, onViewHistory, className }: WalletCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: wallet.currency,
    }).format(amount);
  };

  return (
    <div className={cn('bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-primary)] p-6', className)}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm text-[var(--text-secondary)] mb-1">Available Balance</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[var(--text-primary)]">
              {formatCurrency(wallet.balance)}
            </span>
            {wallet.thisMonthChange !== undefined && (
              <span className={cn(
                'text-sm font-medium flex items-center gap-0.5',
                wallet.thisMonthChange >= 0 ? 'text-success-600' : 'text-error-600'
              )}>
                {wallet.thisMonthChange >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {wallet.thisMonthChange >= 0 ? '+' : ''}{wallet.thisMonthChange}%
              </span>
            )}
          </div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
          <DollarSign className="w-6 h-6 text-accent-600" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-[var(--border-primary)]">
        <div>
          <p className="text-xs text-[var(--text-tertiary)] mb-1">Pending</p>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {formatCurrency(wallet.pendingAmount)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--text-tertiary)] mb-1">Total Earned</p>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {formatCurrency(wallet.totalEarned)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--text-tertiary)] mb-1">Withdrawn</p>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {formatCurrency(wallet.totalWithdrawn)}
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button onClick={onWithdraw} fullWidth>
          <ArrowUpRight className="w-4 h-4 mr-2" />
          Withdraw
        </Button>
        <Button variant="secondary" onClick={onViewHistory} fullWidth>
          <ArrowDownRight className="w-4 h-4 mr-2" />
          History
        </Button>
      </div>
    </div>
  );
}
