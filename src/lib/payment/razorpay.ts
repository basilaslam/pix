import Razorpay from 'razorpay';
import crypto from 'crypto';
import { PaymentProvider, CreateOrderParams, VerifyPaymentParams } from './types';

export class RazorpayProvider implements PaymentProvider {
    private instance: Razorpay;

    constructor() {
        // Allows instantiation even if credentials missing (e.g. during build), check methods instead or ensure envs
        this.instance = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID || 'test',
            key_secret: process.env.RAZORPAY_KEY_SECRET || 'test',
        });
    }

    async createOrder(params: CreateOrderParams) {
        const options = {
            amount: params.amount,
            currency: params.currency,
            receipt: params.receipt,
            notes: params.notes,
        };
        return this.instance.orders.create(options);
    }

    async verifyPayment(params: VerifyPaymentParams): Promise<boolean> {
        const { orderId, paymentId, signature } = params;
        const secret = process.env.RAZORPAY_KEY_SECRET;

        if (!secret) return false;

        const hmac = crypto.createHmac('sha256', secret);
        hmac.update(orderId + "|" + paymentId);
        const generatedSignature = hmac.digest('hex');

        return generatedSignature === signature;
    }

    getProviderName(): string {
        return 'razorpay';
    }
}
