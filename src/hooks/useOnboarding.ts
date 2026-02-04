import { useState, useEffect, useCallback } from 'react';

export function useOnboarding(storageKey: string) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    // Check if user has already seen onboarding
    const completed = localStorage.getItem(`${storageKey}-completed`);
    const skipped = localStorage.getItem(`${storageKey}-skipped`);
    
    if (!completed && !skipped) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setHasCompleted(true);
    }
  }, [storageKey]);

  const close = useCallback(() => {
    setIsOpen(false);
    localStorage.setItem(`${storageKey}-skipped`, 'true');
  }, [storageKey]);

  const complete = useCallback(() => {
    setIsOpen(false);
    setHasCompleted(true);
    localStorage.setItem(`${storageKey}-completed`, 'true');
  }, [storageKey]);

  const restart = useCallback(() => {
    localStorage.removeItem(`${storageKey}-completed`);
    localStorage.removeItem(`${storageKey}-skipped`);
    setIsOpen(true);
    setHasCompleted(false);
  }, [storageKey]);

  return {
    isOpen,
    hasCompleted,
    close,
    complete,
    restart,
  };
}
