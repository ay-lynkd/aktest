import { motion, type Variants } from 'framer-motion';
import { cn } from '../../utils/cn';
import type { ReactNode } from 'react';

interface HoverCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'lift' | 'glow' | 'border' | 'scale';
}

/**
 * HoverCard Component
 * Provides various hover animation effects for cards
 */
export function HoverCard({ 
  children, 
  className,
  variant = 'lift' 
}: HoverCardProps) {
  const variants: Record<string, Variants> = {
    default: {},
    lift: {
      rest: { y: 0, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
      hover: { 
        y: -4, 
        boxShadow: '0 12px 24px -8px rgba(0,0,0,0.15)',
        transition: { duration: 0.25 }
      },
    },
    glow: {
      rest: { boxShadow: '0 0 0 rgba(8, 145, 178, 0)' },
      hover: { 
        boxShadow: '0 0 20px rgba(8, 145, 178, 0.3)',
        transition: { duration: 0.3 }
      },
    },
    border: {
      rest: { borderColor: 'var(--border-primary)' },
      hover: { 
        borderColor: 'var(--accent-500)',
        transition: { duration: 0.2 }
      },
    },
    scale: {
      rest: { scale: 1 },
      hover: { 
        scale: 1.02,
        transition: { duration: 0.2 }
      },
    },
  };

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={variants[variant]}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * ImageZoom - Smooth zoom effect on image hover
 */
interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  zoomScale?: number;
}

export function ImageZoom({ 
  src, 
  alt, 
  className,
  containerClassName,
  zoomScale = 1.08
}: ImageZoomProps) {
  return (
    <motion.div 
      className={cn('overflow-hidden', containerClassName)}
      whileHover="hover"
      initial="rest"
    >
      <motion.img
        src={src}
        alt={alt}
        className={cn('w-full h-full object-cover', className)}
        variants={{
          rest: { scale: 1 },
          hover: { 
            scale: zoomScale,
            transition: { duration: 0.4 }
          }
        }}
      />
    </motion.div>
  );
}

/**
 * RevealActions - Shows action buttons on hover
 */
interface RevealActionsProps {
  children: ReactNode;
  actions: ReactNode;
  className?: string;
  position?: 'bottom' | 'top' | 'overlay';
}

export function RevealActions({ 
  children, 
  actions, 
  className,
  position = 'bottom'
}: RevealActionsProps) {
  const positionStyles = {
    bottom: 'absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0',
    top: 'absolute top-0 left-0 right-0 -translate-y-full group-hover:translate-y-0',
    overlay: 'absolute inset-0 opacity-0 group-hover:opacity-100',
  };

  return (
    <div className={cn('relative group overflow-hidden', className)}>
      {children}
      <div className={cn(
        'transition-all duration-300 ease-out',
        positionStyles[position]
      )}>
        {actions}
      </div>
    </div>
  );
}

/**
 * ShineEffect - Adds a shine/glare effect on hover
 */
interface ShineEffectProps {
  children: ReactNode;
  className?: string;
}

export function ShineEffect({ children, className }: ShineEffectProps) {
  return (
    <div className={cn('relative overflow-hidden group', className)}>
      {children}
      <div 
        className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
      />
    </div>
  );
}

/**
 * TiltCard - 3D tilt effect on hover
 */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltAmount?: number;
}

export function TiltCard({ children, className, tiltAmount = 5 }: TiltCardProps) {
  return (
    <motion.div
      className={cn(className)}
      whileHover={{ 
        rotateX: -tiltAmount, 
        rotateY: tiltAmount,
        transition: { duration: 0.3 }
      }}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' as const }}
    >
      {children}
    </motion.div>
  );
}

/**
 * MagneticButton - Button that follows cursor slightly
 */
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function MagneticButton({ 
  children, 
  className,
  onClick 
}: MagneticButtonProps) {
  return (
    <motion.button
      className={cn(className)}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.button>
  );
}

/**
 * RippleEffect - Click ripple animation
 */
interface RippleEffectProps {
  children: ReactNode;
  className?: string;
}

export function RippleEffect({ children, className }: RippleEffectProps) {
  return (
    <motion.div
      className={cn('relative overflow-hidden', className)}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

export default HoverCard;
