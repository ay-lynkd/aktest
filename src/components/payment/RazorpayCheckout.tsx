import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';
import { cn } from '../../utils/cn';
import { Loader2, CreditCard, CheckCircle, Shield, Clock } from 'lucide-react';

// Razorpay type declarations
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  image?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler: (response: RazorpayResponse) => void;
}

interface RazorpayInstance {
  open: () => void;
  close: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  on: (event: string, callback: (response?: any) => void) => void;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayCheckoutProps {
  amount: number; // Amount in paise (smallest currency unit)
  bookingId: string;
  assetName: string;
  userEmail?: string;
  userName?: string;
  userPhone?: string;
  onSuccess?: (paymentId: string, orderId: string) => void;
  onFailure?: (error: Error) => void;
  className?: string;
  buttonText?: string;
}

// Load Razorpay script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export function RazorpayCheckout({
  amount,
  bookingId,
  assetName,
  userEmail,
  userName,
  userPhone,
  onSuccess,
  onFailure,
  className,
  buttonText = 'Pay Now',
}: RazorpayCheckoutProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const { success, error } = useToast();

  // Load Razorpay script on mount
  useEffect(() => {
    loadRazorpayScript().then((loaded) => {
      setIsScriptLoaded(loaded);
      if (!loaded) {
        error('Payment Error', 'Failed to load payment gateway. Please refresh and try again.');
      }
    });
  }, []);

  // Create order on backend (mock for now)
  const createOrder = useCallback(async (): Promise<{ orderId: string; amount: number }> => {
    // TODO: Replace with actual API call to create Razorpay order
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      orderId: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      amount,
    };
  }, [amount, bookingId]);

  // Verify payment on backend (mock for now)
  const verifyPayment = useCallback(async (
    _paymentId: string,
    _orderId: string,
    _signature: string
  ): Promise<boolean> => {
    // TODO: Replace with actual API call to verify payment
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  }, []);

  const handlePayment = async () => {
    if (!isScriptLoaded || !window.Razorpay) {
      error('Payment Error', 'Payment gateway not loaded. Please refresh and try again.');
      return;
    }

    setIsLoading(true);
    setPaymentStatus('processing');

    try {
      const { orderId } = await createOrder();

      const options: RazorpayOptions = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_YourTestKeyHere',
        amount,
        currency: 'INR',
        name: 'BookAnySpace',
        description: `Booking for ${assetName}`,
        order_id: orderId,
        image: '/logo.png',
        prefill: {
          name: userName,
          email: userEmail,
          contact: userPhone,
        },
        notes: {
          booking_id: bookingId,
          asset_name: assetName,
        },
        theme: {
          color: '#0891b2',
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false);
            setPaymentStatus('idle');
          },
        },
        handler: async (response: RazorpayResponse) => {
          try {
            const isValid = await verifyPayment(
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature
            );

            if (isValid) {
              setPaymentStatus('success');
              success('Payment Successful', `Payment ID: ${response.razorpay_payment_id}`);
              onSuccess?.(response.razorpay_payment_id, response.razorpay_order_id);
            } else {
              throw new Error('Payment verification failed');
            }
          } catch (err) {
            setPaymentStatus('failed');
            error('Payment Failed', 'Verification failed. Please contact support.');
            onFailure?.(err as Error);
          } finally {
            setIsLoading(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', (response) => {
        setPaymentStatus('failed');
        setIsLoading(false);
        error('Payment Failed', response.error.description);
        onFailure?.(new Error(response.error.description));
      });

      rzp.open();
    } catch (err) {
      setPaymentStatus('failed');
      setIsLoading(false);
      error('Payment Error', 'Something went wrong. Please try again.');
      onFailure?.(err as Error);
    }
  };

  // Format amount for display (convert paise to rupees)
  const displayAmount = (amount / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  return (
    <div className={cn('space-y-4', className)}>
      <AnimatePresence mode="wait">
        {paymentStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-success-50 border border-success-200 rounded-xl p-4 flex items-center gap-3"
          >
            <CheckCircle className="w-6 h-6 text-success-600" />
            <div>
              <p className="font-medium text-success-800">Payment Successful!</p>
              <p className="text-sm text-success-600">Your booking has been confirmed.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {paymentStatus !== 'success' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Button
            onClick={handlePayment}
            disabled={isLoading || !isScriptLoaded}
            fullWidth
            size="lg"
            className="relative overflow-hidden"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5 mr-2" />
                {buttonText} - {displayAmount}
              </>
            )}
          </Button>

          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-[var(--text-tertiary)]">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>Instant Confirmation</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[var(--border-primary)]">
            <p className="text-xs text-[var(--text-tertiary)] text-center mb-2">
              Accepted Payment Methods
            </p>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {['UPI', 'Cards', 'NetBanking', 'Wallets'].map((method) => (
                <span
                  key={method}
                  className="px-2 py-1 bg-[var(--bg-tertiary)] rounded text-xs text-[var(--text-secondary)]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Payment Summary Component
interface PaymentSummaryProps {
  subtotal: number;
  taxes: number;
  fees: number;
  total: number;
  nights?: number;
  unitPrice: number;
  unit: string;
  className?: string;
}

export function PaymentSummary({
  subtotal,
  taxes,
  fees,
  total,
  nights,
  unitPrice,
  unit,
  className,
}: PaymentSummaryProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={cn('bg-[var(--bg-secondary)] rounded-xl p-5 space-y-3', className)}>
      <h3 className="font-semibold text-[var(--text-primary)]">Price Details</h3>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--text-secondary)]">
            {formatAmount(unitPrice)} × {nights || 1} {unit}
            {nights !== 1 ? 's' : ''}
          </span>
          <span className="text-[var(--text-primary)]">{formatAmount(subtotal)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-[var(--text-secondary)]">Service Fee</span>
          <span className="text-[var(--text-primary)]">{formatAmount(fees)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-[var(--text-secondary)]">Taxes (18% GST)</span>
          <span className="text-[var(--text-primary)]">{formatAmount(taxes)}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border-primary)]">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-[var(--text-primary)]">Total</span>
          <span className="font-bold text-lg text-[var(--text-primary)]">
            {formatAmount(total)}
          </span>
        </div>
        <p className="text-xs text-[var(--text-tertiary)] mt-1">
          Includes all taxes and fees
        </p>
      </div>
    </div>
  );
}

export default RazorpayCheckout;
