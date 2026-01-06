export interface CreateOrderParams {
    amount: number; // in lowest denomination (e.g. cents/paise)
    currency: string;
    receipt?: string;
    notes?: Record<string, string>;
}

export interface VerifyPaymentParams {
    orderId: string;
    paymentId: string;
    signature: string;
}

export interface PaymentProvider {
    createOrder(params: CreateOrderParams): Promise<any>;
    verifyPayment(params: VerifyPaymentParams): Promise<boolean>;
    getProviderName(): string;
}
