import { z } from 'zod';

// ============================================================================
// AUTH VALIDATION SCHEMAS
// ============================================================================

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'You must accept the terms and conditions',
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const agentSignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  businessName: z.string().min(2, 'Business name is required'),
  agentType: z.enum(['individual', 'company']),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

// ============================================================================
// LISTING VALIDATION SCHEMAS
// ============================================================================

export const listingSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title is too long'),
  description: z.string().min(20, 'Description must be at least 20 characters').max(2000, 'Description is too long'),
  propertyType: z.string().min(1, 'Please select a property type'),
  location: z.string().min(5, 'Please enter a valid address'),
  price: z.string().refine(val => !isNaN(Number(val)) && Number(val) > 0, {
    message: 'Please enter a valid price',
  }),
  priceUnit: z.enum(['hour', 'day', 'week', 'month']),
  bedrooms: z.string().optional(),
  bathrooms: z.string().optional(),
  area: z.string().optional(),
  amenities: z.array(z.string()).optional(),
});

// ============================================================================
// BOOKING VALIDATION SCHEMAS
// ============================================================================

export const bookingDetailsSchema = z.object({
  startDate: z.string().min(1, 'Please select a check-in date'),
  endDate: z.string().min(1, 'Please select a check-out date'),
  guests: z.string().min(1, 'Please select number of guests'),
}).refine(data => {
  if (!data.startDate || !data.endDate) return true;
  return new Date(data.endDate) > new Date(data.startDate);
}, {
  message: 'Check-out date must be after check-in date',
  path: ['endDate'],
});

export const paymentSchema = z.object({
  cardName: z.string().min(2, 'Please enter the name on card'),
  cardNumber: z.string()
    .min(16, 'Card number must be 16 digits')
    .max(19, 'Card number is too long')
    .regex(/^[\d\s-]+$/, 'Please enter a valid card number'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, 'Please enter expiry in MM/YY format'),
  cvc: z.string().min(3, 'CVC must be at least 3 digits').max(4, 'CVC is too long'),
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
export type AgentSignupFormData = z.infer<typeof agentSignupSchema>;
export type ListingFormData = z.infer<typeof listingSchema>;
export type BookingDetailsFormData = z.infer<typeof bookingDetailsSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
