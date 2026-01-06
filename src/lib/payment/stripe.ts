import Stripe from 'stripe';
import { PaymentProvider, CreateOrderParams, VerifyPaymentParams } from './types';

export class StripeProvider implements PaymentProvider {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
            apiVersion: '2024-12-18.acacia',
            typescript: true,
        } as any);
    }

    async createOrder(params: CreateOrderParams) {
        // Stripe PaymentIntent
        return this.stripe.paymentIntents.create({
            amount: params.amount,
            currency: params.currency,
            metadata: params.notes,
        });
    }

    async verifyPayment(params: VerifyPaymentParams): Promise<boolean> {
        // Basic verification by checking status
        if (!params.paymentId) return false;
        try {
            const intent = await this.stripe.paymentIntents.retrieve(params.paymentId);
            return intent.status === 'succeeded';
        } catch (e) {
            return false;
        }
    }

    getProviderName(): string {
        return 'stripe';
    }
}
