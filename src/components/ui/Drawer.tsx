import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { X } from 'lucide-react';
import { Button } from './Button';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  position?: 'left' | 'right' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
  showCloseButton?: boolean;
  footer?: React.ReactNode;
  className?: string;
}

const sizeClasses = {
  left: {
    sm: 'w-80',
    md: 'w-96',
    lg: 'w-[32rem]',
    full: 'w-full',
  },
  right: {
    sm: 'w-80',
    md: 'w-96',
    lg: 'w-[32rem]',
    full: 'w-full',
  },
  bottom: {
    sm: 'h-64',
    md: 'h-80',
    lg: 'h-[60vh]',
    full: 'h-[90vh]',
  },
};

export function Drawer({
  isOpen,
  onClose,
  title,
  children,
  position = 'right',
  size = 'md',
  showCloseButton = true,
  footer,
  className,
}: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && contentRef.current) {
      contentRef.current.focus();
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      handleClose();
    }
  };

  const getTransformStyles = () => {
    if (isClosing) {
      switch (position) {
        case 'left': return '-translate-x-full';
        case 'right': return 'translate-x-full';
        case 'bottom': return 'translate-y-full';
      }
    }
    return 'translate-x-0 translate-y-0';
  };

  const positionClasses = {
    left: 'left-0 top-0 bottom-0 h-full',
    right: 'right-0 top-0 bottom-0 h-full',
    bottom: 'left-0 right-0 bottom-0 rounded-t-2xl',
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className={cn(
        'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm',
        'transition-opacity duration-300',
        isClosing ? 'opacity-0' : 'opacity-100'
      )}
      aria-modal="true"
      role="dialog"
    >
      <div
        ref={contentRef}
        tabIndex={-1}
        className={cn(
          'absolute bg-[var(--bg-elevated)] shadow-2xl overflow-hidden flex flex-col',
          positionClasses[position],
          sizeClasses[position][size],
          'transition-transform duration-300 ease-out',
          getTransformStyles(),
          className
        )}
      >
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-primary)] flex-shrink-0">
            {title && (
              <h2 className="text-lg font-semibold text-[var(--text-primary)] flex-1 pr-4">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="h-9 w-9 p-0 rounded-full flex-shrink-0"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
        
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          {children}
        </div>
        
        {footer && (
          <div className="px-6 py-4 border-t border-[var(--border-primary)] bg-[var(--bg-secondary)] flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
