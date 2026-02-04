import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { Button } from './Button';
import { X, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';

export interface OnboardingStep {
  id: string;
  target: string; // CSS selector
  title: string;
  description: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

interface OnboardingProps {
  steps: OnboardingStep[];
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
  storageKey?: string;
}

export function Onboarding({ 
  steps, 
  isOpen, 
  onClose, 
  onComplete,
  storageKey 
}: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [arrowPosition, setArrowPosition] = useState<'top' | 'bottom' | 'left' | 'right'>('bottom');

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  // Calculate tooltip position
  useEffect(() => {
    if (!isOpen || !currentStepData) return;

    const targetElement = document.querySelector(currentStepData.target);
    if (!targetElement) return;

    const rect = targetElement.getBoundingClientRect();
    const placement = currentStepData.placement || 'bottom';
    const tooltipWidth = 320;
    const tooltipHeight = 200;
    const gap = 12;

    let top = 0;
    let left = 0;
    let arrow: 'top' | 'bottom' | 'left' | 'right' = 'bottom';

    switch (placement) {
      case 'bottom':
        top = rect.bottom + gap;
        left = rect.left + rect.width / 2 - tooltipWidth / 2;
        arrow = 'top';
        break;
      case 'top':
        top = rect.top - tooltipHeight - gap;
        left = rect.left + rect.width / 2 - tooltipWidth / 2;
        arrow = 'bottom';
        break;
      case 'left':
        top = rect.top + rect.height / 2 - tooltipHeight / 2;
        left = rect.left - tooltipWidth - gap;
        arrow = 'right';
        break;
      case 'right':
        top = rect.top + rect.height / 2 - tooltipHeight / 2;
        left = rect.right + gap;
        arrow = 'left';
        break;
    }

    // Boundary checks
    const padding = 16;
    if (left < padding) left = padding;
    if (left + tooltipWidth > window.innerWidth - padding) {
      left = window.innerWidth - tooltipWidth - padding;
    }
    if (top < padding) top = rect.bottom + gap;
    if (top + tooltipHeight > window.innerHeight - padding) {
      top = rect.top - tooltipHeight - gap;
    }

    setTooltipPosition({ top, left });
    setArrowPosition(arrow);

    // Highlight target element
    targetElement.classList.add('onboarding-highlight');
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

    return () => {
      targetElement.classList.remove('onboarding-highlight');
    };
  }, [isOpen, currentStep, currentStepData]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft' && !isFirstStep) {
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentStep, isFirstStep]);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      if (storageKey) {
        localStorage.setItem(storageKey, 'completed');
      }
      onComplete?.();
      onClose();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  }, [isLastStep, storageKey, onComplete, onClose]);

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    if (storageKey) {
      localStorage.setItem(storageKey, 'skipped');
    }
    onClose();
  };

  if (!isOpen || !currentStepData) return null;

  const arrowClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-[var(--bg-elevated)]',
    bottom: 'top-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[var(--bg-elevated)]',
    left: 'right-full top-1/2 -translate-y-1/2 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-[var(--bg-elevated)]',
    right: 'left-full top-1/2 -translate-y-1/2 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-[var(--bg-elevated)]',
  };

  return createPortal(
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={handleSkip}
      />

      {/* Tooltip */}
      <div
        className="fixed z-[60] w-80 bg-[var(--bg-elevated)] rounded-xl shadow-2xl border border-[var(--border-primary)] p-5 transition-all duration-300"
        style={{ top: tooltipPosition.top, left: tooltipPosition.left }}
      >
        {/* Arrow */}
        <div 
          className={cn('absolute w-0 h-0', arrowClasses[arrowPosition])}
        />

        {/* Close button */}
        <button
          onClick={handleSkip}
          className="absolute top-3 right-3 p-1 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
          aria-label="Skip tour"
        >
          <X className="w-4 h-4 text-[var(--text-tertiary)]" />
        </button>

        {/* Progress */}
        <div className="flex items-center gap-1 mb-4">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors',
                idx <= currentStep ? 'bg-accent-600' : 'bg-[var(--bg-tertiary)]'
              )}
            />
          ))}
        </div>

        {/* Content */}
        <div className="mb-6">
          <span className="text-xs font-medium text-accent-600 uppercase tracking-wider">
            Step {currentStep + 1} of {steps.length}
          </span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-1">
            {currentStepData.title}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-2">
            {currentStepData.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleSkip}
            className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"
          >
            Skip tour
          </button>
          
          <div className="flex gap-2">
            {!isFirstStep && (
              <Button variant="secondary" size="sm" onClick={handlePrevious}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
            )}
            <Button size="sm" onClick={handleNext}>
              {isLastStep ? (
                <>
                  Finish
                  <CheckCircle className="w-4 h-4 ml-1" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Highlight styles */}
      <style>{`
        .onboarding-highlight {
          position: relative !important;
          z-index: 55 !important;
          box-shadow: 0 0 0 4px var(--accent-500, #2563eb), 0 0 0 9999px rgba(0, 0, 0, 0.5) !important;
          border-radius: 4px !important;
        }
      `}</style>
    </>,
    document.body
  );
}

// Hook for managing onboarding state
export function useOnboarding(storageKey: string) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    const status = localStorage.getItem(storageKey);
    if (!status || status === 'pending') {
      // Delay showing to let page load
      const timer = setTimeout(() => setIsOpen(true), 1000);
      return () => clearTimeout(timer);
    } else {
      setHasCompleted(true);
    }
  }, [storageKey]);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const complete = useCallback(() => {
    localStorage.setItem(storageKey, 'completed');
    setHasCompleted(true);
    setIsOpen(false);
  }, [storageKey]);

  const reset = useCallback(() => {
    localStorage.removeItem(storageKey);
    setHasCompleted(false);
    setIsOpen(true);
  }, [storageKey]);

  return {
    isOpen,
    hasCompleted,
    close,
    complete,
    reset,
  };
}

// First-time agent onboarding steps
export const agentOnboardingSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    target: '[data-onboarding="welcome"]',
    title: 'Welcome to Agent Portal!',
    description: 'This is your dashboard where you can manage listings, track earnings, and connect with property owners.',
    placement: 'bottom',
  },
  {
    id: 'invite-owner',
    target: '[data-onboarding="invite-owner"]',
    title: 'Invite Property Owners',
    description: 'Start by inviting property owners. Once they accept, you can create and manage listings on their behalf.',
    placement: 'bottom',
  },
  {
    id: 'create-listing',
    target: '[data-onboarding="create-listing"]',
    title: 'Create Listings',
    description: 'Create listings for your connected owners. Each listing needs owner approval before going live.',
    placement: 'left',
  },
  {
    id: 'wallet',
    target: '[data-onboarding="wallet"]',
    title: 'Track Your Earnings',
    description: 'Monitor your commissions and withdraw earnings directly to your bank account.',
    placement: 'left',
  },
  {
    id: 'approvals',
    target: '[data-onboarding="approvals"]',
    title: 'Manage Approvals',
    description: 'Keep track of pending owner approvals and respond to change requests quickly.',
    placement: 'right',
  },
];
