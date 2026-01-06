import { RazorpayProvider } from './razorpay';
import { StripeProvider } from './stripe';
import { PaymentProvider } from './types';

// Use environment variable or default to razorpay
const PAYMENT_PROVIDER = process.env.PAYMENT_PROVIDER || 'razorpay';

export function getPaymentProvider(): PaymentProvider {
    if (PAYMENT_PROVIDER === 'stripe') {
        return new StripeProvider();
    }
    return new RazorpayProvider();
}
