// SmartGain Frontend - Subscription API Endpoints
// All subscription and payment-related API calls

import client from '@/api/client';
import {
  CreateOrderData,
  CreateOrderResponse,
  VerifyPaymentData,
  SubscriptionResponse,
  PaymentRecord,
  SubscriptionInfo,
} from '@/api/types';

// ============================================================================
// API Response Wrappers
// ============================================================================

interface ApiSuccess<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

// ============================================================================
// Subscription API Functions
// ============================================================================

export const subscriptionApi = {
  /**
   * Create a Razorpay order for purchasing a plan
   */
  createOrder: async (data: CreateOrderData): Promise<CreateOrderResponse> => {
    const response = await client.post<ApiSuccess<CreateOrderResponse>>(
      '/subscription/create-order',
      data
    );
    return response.data;
  },

  /**
   * Verify Razorpay payment and activate subscription
   */
  verifyPayment: async (data: VerifyPaymentData): Promise<{ subscription: SubscriptionInfo; user: any }> => {
    const response = await client.post<ApiSuccess<{ subscription: SubscriptionInfo; user: any }>>(
      '/subscription/verify-payment',
      data
    );
    return response.data;
  },

  /**
   * Get current subscription details
   */
  getSubscription: async (): Promise<SubscriptionResponse> => {
    const response = await client.get<ApiSuccess<SubscriptionResponse>>('/subscription');
    return response.data;
  },

  /**
   * Cancel current subscription
   */
  cancelSubscription: async (): Promise<{ cancelledAt: string; accessUntil: string }> => {
    const response = await client.post<ApiSuccess<{ cancelledAt: string; accessUntil: string }>>(
      '/subscription/cancel'
    );
    return response.data;
  },

  /**
   * Change subscription plan (upgrade or downgrade)
   */
  changePlan: async (data: { newPlan: string; billingCycle?: string }): Promise<any> => {
    const response = await client.post<ApiSuccess<any>>('/subscription/change-plan', data);
    return response.data;
  },

  /**
   * Get payment history
   */
  getPaymentHistory: async (): Promise<{ payments: PaymentRecord[]; total: number }> => {
    const response = await client.get<ApiSuccess<{ payments: PaymentRecord[]; total: number }>>(
      '/subscription/payments'
    );
    return response.data;
  },
};

export const paymentApi = subscriptionApi;

// ============================================================================
// Razorpay Checkout Helper
// ============================================================================

declare global {
  interface Window {
    Razorpay: new (options: any) => { open(): void };
  }
}

/**
 * Loads the Razorpay checkout script dynamically
 */
export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/**
 * Opens the Razorpay payment modal
 * Returns a promise that resolves with payment response or rejects on dismiss/error
 */
export const openRazorpayCheckout = (options: {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  planName: string;
  userName?: string;
  userEmail?: string;
  demo?: boolean;
}): Promise<{ razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string; demo?: boolean }> => {
  return new Promise((resolve, reject) => {
    if (options.demo || options.keyId === 'rzp_test_placeholder' || !options.keyId) {
      // Demo mode: simulate a successful payment
      setTimeout(() => {
        resolve({
          razorpay_payment_id: `demo_pay_${Date.now()}`,
          razorpay_order_id: options.orderId,
          razorpay_signature: 'demo_signature',
          demo: true,
        });
      }, 1500);
      return;
    }

    const rzp = new window.Razorpay({
      key: options.keyId,
      amount: options.amount,
      currency: options.currency,
      name: 'SmartGain',
      description: `${options.planName} Subscription`,
      order_id: options.orderId,
      image: '/favicon.ico',
      handler: (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
        resolve(response);
      },
      prefill: {
        name: options.userName || '',
        email: options.userEmail || '',
      },
      theme: {
        color: '#f97316',
      },
      modal: {
        ondismiss: () => {
          reject(new Error('Payment cancelled by user'));
        },
      },
    });
    rzp.open();
  });
};
