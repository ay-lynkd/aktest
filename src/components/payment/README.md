# Razorpay Payment Integration

This module provides Razorpay payment gateway integration for the BookAnySpace application.

## Setup

1. **Get Razorpay API Keys:**
   - Sign up at https://dashboard.razorpay.com/
   - Get your Test API Key ID and Secret
   - Copy `.env.example` to `.env` and add your keys:
   ```
   VITE_RAZORPAY_KEY_ID=rzp_test_YourTestKeyHere
   VITE_RAZORPAY_KEY_SECRET=YourTestSecretHere
   ```

2. **Backend Integration (Required for Production):**
   - Create an endpoint to create Razorpay orders:
     ```typescript
     // POST /api/payments/create-order
     {
       "amount": 100000,  // Amount in paise (₹1000)
       "currency": "INR",
       "bookingId": "BK_123"
     }
     ```
   - Create an endpoint to verify payments:
     ```typescript
     // POST /api/payments/verify
     {
       "paymentId": "pay_xxx",
       "orderId": "order_xxx",
       "signature": "xxx"
     }
     ```

## Usage

### Basic Usage

```tsx
import { RazorpayCheckout, PaymentSummary } from '../components/payment';

function BookingPage() {
  const handlePaymentSuccess = (paymentId: string, orderId: string) => {
    console.log('Payment successful:', paymentId);
    // Handle successful booking
  };

  const handlePaymentFailure = (error: Error) => {
    console.error('Payment failed:', error);
    // Handle payment failure
  };

  return (
    <div>
      <PaymentSummary
        subtotal={8000}
        taxes={1440}  // 18% GST
        fees={500}
        total={9940}
        nights={2}
        unitPrice={4000}
        unit="night"
      />
      
      <RazorpayCheckout
        amount={994000}  // Amount in paise (₹9940 * 100)
        bookingId="BK_123"
        assetName="Luxury Villa in Goa"
        userEmail="customer@example.com"
        userName="John Doe"
        userPhone="+91 98765 43210"
        onSuccess={handlePaymentSuccess}
        onFailure={handlePaymentFailure}
        buttonText="Pay Now"
      />
    </div>
  );
}
```

## Components

### RazorpayCheckout

Main payment component that loads the Razorpay checkout modal.

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `amount` | `number` | Yes | Amount in paise (smallest currency unit) |
| `bookingId` | `string` | Yes | Unique booking identifier |
| `assetName` | `string` | Yes | Name of the space being booked |
| `userEmail` | `string` | Optional | Customer email for prefill |
| `userName` | `string` | Optional | Customer name for prefill |
| `userPhone` | `string` | Optional | Customer phone for prefill |
| `onSuccess` | `(paymentId, orderId) => void` | Optional | Callback on successful payment |
| `onFailure` | `(error) => void` | Optional | Callback on payment failure |
| `buttonText` | `string` | Optional | Custom button text |

### PaymentSummary

Displays a breakdown of pricing including subtotal, taxes, and fees.

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `subtotal` | `number` | Yes | Base price × nights |
| `taxes` | `number` | Yes | GST amount (18%) |
| `fees` | `number` | Yes | Service/platform fees |
| `total` | `number` | Yes | Final payable amount |
| `nights` | `number` | Optional | Number of nights |
| `unitPrice` | `number` | Yes | Price per unit |
| `unit` | `string` | Yes | Unit type (night/day/hour) |

## Currency

All amounts in the application are now in **Indian Rupees (INR)**.

- Display format: `₹12,450`
- API format (paise): `1245000` (₹12,450 × 100)
- GST: 18% (included in pricing)

## Test Cards

Use these test card numbers in the Razorpay sandbox:

| Card Type | Number | CVV | Expiry |
|-----------|--------|-----|--------|
| Visa | 4111 1111 1111 1111 | Any 3 digits | Any future date |
| Mastercard | 5555 5555 5555 4444 | Any 3 digits | Any future date |
| UPI | Use any UPI ID | - | - |

## Security Notes

1. **Never expose your Key Secret in the frontend** - only use the Key ID
2. **Always verify payments on the backend** using Razorpay's signature verification
3. **Use HTTPS in production** for all payment-related endpoints

## Troubleshooting

**Error: "Payment gateway not loaded"**
- Check internet connection
- Verify Razorpay script is loading from `https://checkout.razorpay.com/v1/checkout.js`

**Error: "Invalid API Key"**
- Verify `VITE_RAZORPAY_KEY_ID` is set correctly in `.env`
- Make sure you're using Test keys for development

**Payment verification fails**
- Ensure backend verification endpoint is properly implemented
- Check that signature is being generated correctly on the server
