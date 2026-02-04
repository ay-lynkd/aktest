import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { OwnerSidebar } from '../../components/layout/OwnerSidebar';
import { mockOwnerApprovals, mockAgentListings, formatDate, type OwnerApproval } from '../../data/mockAgentOwner';
import { CheckCircle, XCircle, MessageSquare, User, Building2, Menu } from 'lucide-react';
import { MobileSidebar } from '../../components/layout/MobileSidebar';

export function OwnerApprovals() {
  const [, setSelectedApproval] = useState<OwnerApproval | null>(null);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'changes'>('approve');
  const [notes, setNotes] = useState('');

  const pendingApprovals = mockOwnerApprovals.filter(a => a.status === 'pending');
  const completedApprovals = mockOwnerApprovals.filter(a => a.status !== 'pending');

  const handleAction = (approval: OwnerApproval, action: 'approve' | 'reject' | 'changes') => {
    setSelectedApproval(approval);
    setActionType(action);
    setActionModalOpen(true);
  };

  const submitAction = () => {
    alert(`${actionType} submitted${notes ? `: ${notes}` : ''}`);
    setActionModalOpen(false);
    setNotes('');
  };

  const ApprovalCard = ({ approval }: { approval: OwnerApproval }) => {
    const listing = approval.listingId ? mockAgentListings.find(l => l.id === approval.listingId) : null;
    
    return (
      <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
              {approval.type === 'agent_connection' ? (
                <User className="w-6 h-6 text-accent-600" />
              ) : (
                <Building2 className="w-6 h-6 text-accent-600" />
              )}
            </div>
            <div>
              <h3 className="font-medium text-[var(--text-primary)]">
                {approval.type === 'agent_connection' ? 'Agent Connection Request' : 'Listing Submission'}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                From {approval.agentName} • {formatDate(approval.requestedAt)}
              </p>
            </div>
          </div>
          <StatusBadge status={approval.status} />
        </div>

        {listing && (
          <div className="mb-4 p-4 bg-[var(--bg-secondary)] rounded-lg">
            <p className="text-sm font-medium text-[var(--text-primary)]">{listing.title}</p>
            <p className="text-sm text-[var(--text-secondary)]">{listing.location}</p>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              {listing.price.amount}/{listing.price.unit}
            </p>
          </div>
        )}

        {approval.status === 'pending' ? (
          <div className="flex gap-3">
            <Button 
              variant="secondary" 
              className="flex-1"
              onClick={() => handleAction(approval, 'changes')}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Request Changes
            </Button>
            <Button 
              variant="danger" 
              className="flex-1"
              onClick={() => handleAction(approval, 'reject')}
            >
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button 
              className="flex-1"
              onClick={() => handleAction(approval, 'approve')}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve
            </Button>
          </div>
        ) : (
          <div className="text-sm text-[var(--text-secondary)]">
            {approval.reviewedAt && (
              <p>Reviewed on {formatDate(approval.reviewedAt)}</p>
            )}
            {approval.notes && (
              <p className="mt-1">Notes: {approval.notes}</p>
            )}
          </div>
        )}
      </div>
    );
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
            <span className="font-semibold text-[var(--text-primary)]">Approvals</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">Approvals</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Review and manage agent requests
            </p>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Pending Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Pending ({pendingApprovals.length})
            </h2>
            {pendingApprovals.length > 0 ? (
              <div className="space-y-4">
                {pendingApprovals.map((approval) => (
                  <ApprovalCard key={approval.id} approval={approval} />
                ))}
              </div>
            ) : (
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-8 text-center">
                <CheckCircle className="w-12 h-12 text-success-600 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-[var(--text-primary)]">All caught up!</h3>
                <p className="text-sm text-[var(--text-secondary)]">No pending approvals</p>
              </div>
            )}
          </div>

          {/* History Section */}
          {completedApprovals.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">History</h2>
              <div className="space-y-4">
                {completedApprovals.map((approval) => (
                  <ApprovalCard key={approval.id} approval={approval} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Action Modal */}
      <Modal
        isOpen={actionModalOpen}
        onClose={() => setActionModalOpen(false)}
        title={
          actionType === 'approve' ? 'Approve Submission' :
          actionType === 'reject' ? 'Reject Submission' :
          'Request Changes'
        }
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setActionModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant={actionType === 'reject' ? 'danger' : 'primary'}
              onClick={submitAction}
            >
              {actionType === 'approve' ? 'Approve' :
               actionType === 'reject' ? 'Reject' :
               'Send Request'}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            {actionType === 'approve' && 'This will approve the submission and make the listing live.'}
            {actionType === 'reject' && 'This will reject the submission. The agent will be notified.'}
            {actionType === 'changes' && 'Describe the changes you\'d like the agent to make:'}
          </p>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              actionType === 'changes' ? 'e.g., Please add more photos of the exterior...' :
              'Add optional notes...'
            }
            className="w-full h-32 px-4 py-3 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm resize-none"
          />
        </div>
      </Modal>
    </div>
  );
}
