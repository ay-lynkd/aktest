import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import { useToast } from '../components/ui/Toast';
import { RazorpayCheckout, PaymentSummary } from '../components/payment/RazorpayCheckout';
import { getAssetById } from '../data/unifiedListings';
import { formatCurrency } from '../data/mockAgentOwner';
import { MapPin, Calendar, ArrowLeft, Users, Check } from 'lucide-react';

export function Booking() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { success } = useToast();
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [paymentId, setPaymentId] = useState<string>('');
  
  // Get dates from URL params (passed from ListingDetail)
  const urlStartDate = searchParams.get('start');
  const urlEndDate = searchParams.get('end');
  const urlGuests = searchParams.get('guests');
  
  const [formData, setFormData] = useState({
    startDate: urlStartDate || '',
    endDate: urlEndDate || '',
    guests: urlGuests || '1',
    fullName: '',
    email: '',
    phone: '',
  });

  const { data: asset, isLoading } = useQuery({
    queryKey: ['asset', id],
    queryFn: () => getAssetById(id!),
    enabled: !!id,
  });

  // Calculate nights and pricing dynamically
  const nights = useMemo(() => {
    if (!formData.startDate || !formData.endDate) return 1;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(1, diffDays);
  }, [formData.startDate, formData.endDate]);

  const pricing = useMemo(() => {
    if (!asset) return { subtotal: 0, serviceFee: 0, taxes: 0, total: 0 };
    const subtotal = asset.price.amount * nights;
    const serviceFee = Math.round(subtotal * 0.05); // 5% service fee
    const taxes = Math.round((subtotal + serviceFee) * 0.18); // 18% GST
    const total = subtotal + serviceFee + taxes;
    return { subtotal, serviceFee, taxes, total };
  }, [asset, nights]);

  useEffect(() => {
    // Update URL when dates change
    const params = new URLSearchParams();
    if (formData.startDate) params.set('start', formData.startDate);
    if (formData.endDate) params.set('end', formData.endDate);
    if (formData.guests) params.set('guests', formData.guests);
    navigate(`/app/booking/${id}?${params.toString()}`, { replace: true });
  }, [formData.startDate, formData.endDate, formData.guests, id, navigate]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-8 w-64 mb-6" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton variant="card" className="h-96" />
          <div className="space-y-4">
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
            <Skeleton className="h-24" />
          </div>
        </div>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
          Space not found
        </h1>
        <Button onClick={() => navigate('/app/search')}>Browse Spaces</Button>
      </div>
    );
  }

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startDate || !formData.endDate) {
      alert('Please select check-in and check-out dates');
      return;
    }
    setStep('payment');
  };

  const handlePaymentSuccess = (razorPaymentId: string, _orderId: string) => {
    setPaymentId(razorPaymentId);
    success('Booking Confirmed!', `Your booking for ${asset.title} has been confirmed.`);
    setStep('confirmation');
  };

  const handlePaymentFailure = (error: Error) => {
    console.error('Payment failed:', error);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => step === 'details' ? navigate(-1) : setStep('details')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {step === 'details' ? 'Back' : 'Edit details'}
          </Button>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            {step === 'confirmation' ? 'Booking confirmed!' : 'Complete your booking'}
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <form onSubmit={handleContinueToPayment} className="space-y-6">
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                    Dates
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Check-in
                      </label>
                      <input
                        type="date"
                        value={formData.startDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-accent-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Check-out
                      </label>
                      <input
                        type="date"
                        value={formData.endDate}
                        min={formData.startDate || new Date().toISOString().split('T')[0]}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-accent-500"
                        required
                      />
                    </div>
                  </div>
                  {nights > 0 && (
                    <p className="text-sm text-[var(--text-secondary)] mt-3">
                      {nights} {nights === 1 ? 'night' : 'nights'} selected
                    </p>
                  )}
                </div>

                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Guest information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Number of guests
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-accent-500"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                    Contact Details
                  </h2>
                  <div className="space-y-4">
                    <Input
                      label="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  fullWidth
                  disabled={!formData.startDate || !formData.endDate || !formData.fullName || !formData.email}
                >
                  Continue to payment
                </Button>
              </form>
            )}

            {step === 'payment' && (
              <div className="space-y-6">
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                    Payment
                  </h2>
                  
                  <PaymentSummary
                    subtotal={pricing.subtotal}
                    taxes={pricing.taxes}
                    fees={pricing.serviceFee}
                    total={pricing.total}
                    nights={nights}
                    unitPrice={asset.price.amount}
                    unit="night"
                    className="mb-6"
                  />

                  <RazorpayCheckout
                    amount={pricing.total * 100} // Convert to paise
                    bookingId={`BK_${Date.now()}`}
                    assetName={asset.title}
                    userEmail={formData.email}
                    userName={formData.fullName}
                    userPhone={formData.phone}
                    onSuccess={handlePaymentSuccess}
                    onFailure={handlePaymentFailure}
                    buttonText="Pay with Razorpay"
                  />
                </div>
              </div>
            )}

            {step === 'confirmation' && (
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-success-600" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                  Booking confirmed!
                </h2>
                <p className="text-[var(--text-secondary)] mb-6">
                  Your booking has been confirmed. We've sent a confirmation email to {formData.email}.
                </p>
                <div className="bg-[var(--bg-secondary)] rounded-lg p-4 mb-6 text-left">
                  <h3 className="font-medium text-[var(--text-primary)] mb-2">Booking details</h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-medium">Dates:</span> {formatDate(formData.startDate)} - {formatDate(formData.endDate)}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-medium">Guests:</span> {formData.guests}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-medium">Total:</span> {formatCurrency(pricing.total)}
                    </p>
                    {paymentId && (
                      <p className="text-[var(--text-secondary)]">
                        <span className="font-medium">Payment ID:</span> {paymentId}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/app/bookings">
                    <Button variant="secondary">
                      View my bookings
                    </Button>
                  </Link>
                  <Link to="/app">
                    <Button>
                      Go to dashboard
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Summary card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
              <div className="flex gap-4 mb-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={asset.images[0]}
                    alt={asset.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <Badge size="sm" variant="neutral">{asset.type}</Badge>
                  <h3 className="font-semibold text-[var(--text-primary)] mt-1 line-clamp-2">
                    {asset.title}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)] mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {asset.location.city}
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--border-primary)] pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">
                    {formatCurrency(asset.price.amount)} × {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span className="text-[var(--text-primary)]">{formatCurrency(pricing.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Service fee</span>
                  <span className="text-[var(--text-primary)]">{formatCurrency(pricing.serviceFee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">GST (18%)</span>
                  <span className="text-[var(--text-primary)]">{formatCurrency(pricing.taxes)}</span>
                </div>
                <div className="flex justify-between font-semibold text-[var(--text-primary)] pt-2 border-t border-[var(--border-primary)]">
                  <span>Total</span>
                  <span>{formatCurrency(pricing.total)}</span>
                </div>
              </div>

              {formData.startDate && (
                <div className="mt-4 pt-4 border-t border-[var(--border-primary)]">
                  <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(formData.startDate)} - {formatDate(formData.endDate)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
