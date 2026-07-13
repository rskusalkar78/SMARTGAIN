/**
 * SmartGain - Subscription Controller
 * Handles all subscription and payment operations via Razorpay
 */

import crypto from 'crypto';
import Razorpay from 'razorpay';
import User from '../models/User.js';
import logger from '../utils/logger.js';
import { config } from '../config/index.js';

// ============================================================================
// Razorpay Initialization (lazy-loaded to handle missing keys gracefully)
// ============================================================================

let razorpay = null;

const getRazorpay = () => {
  if (!razorpay) {
    if (!config.razorpay.keyId || config.razorpay.keyId === 'rzp_test_placeholder') {
      logger.warn('Razorpay keys not configured. Payment features will be in demo mode.');
      return null;
    }
    try {
      razorpay = new Razorpay({
        key_id: config.razorpay.keyId,
        key_secret: config.razorpay.keySecret,
      });
    } catch (err) {
      logger.error('Failed to initialize Razorpay:', err.message);
      return null;
    }
  }
  return razorpay;
};

// ============================================================================
// Pricing Configuration
// ============================================================================

const PLAN_PRICES = {
  pro: {
    monthly: 19900,   // ₹199 in paise
    yearly: 149900,   // ₹1499 in paise
  },
  premium: {
    monthly: 49900,   // ₹499 in paise
    yearly: 499900,   // ₹4999 in paise (approx)
  },
};

const PLAN_NAMES = {
  pro: 'SmartGain Pro',
  premium: 'SmartGain Premium',
};

class SubscriptionController {

  /**
   * Create a Razorpay order for subscription purchase
   * POST /api/v1/subscription/create-order
   */
  async createOrder(req, res) {
    try {
      const { plan, billingCycle = 'monthly' } = req.body;
      const userId = req.userId;

      if (!plan || !['pro', 'premium'].includes(plan)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_PLAN',
            message: 'Plan must be either "pro" or "premium"',
            timestamp: new Date().toISOString()
          }
        });
      }

      if (!['monthly', 'yearly'].includes(billingCycle)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_BILLING_CYCLE',
            message: 'Billing cycle must be "monthly" or "yearly"',
            timestamp: new Date().toISOString()
          }
        });
      }

      const amount = PLAN_PRICES[plan][billingCycle];
      const rzpInstance = getRazorpay();

      let order;

      if (!rzpInstance) {
        // Demo mode: create a mock order when Razorpay is not configured
        order = {
          id: `demo_order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          amount,
          currency: 'INR',
          status: 'created',
          demo: true,
        };
        logger.info('Created demo order (Razorpay not configured)', { userId, plan, billingCycle });
      } else {
        order = await rzpInstance.orders.create({
          amount,
          currency: 'INR',
          receipt: `sg_${userId.slice(-8)}_${Date.now()}`,
          notes: {
            userId,
            plan,
            billingCycle,
          },
        });
        logger.info('Razorpay order created', { orderId: order.id, userId, plan, billingCycle });
      }

      return res.status(200).json({
        success: true,
        data: {
          orderId: order.id,
          amount: order.amount,
          currency: order.currency,
          keyId: config.razorpay.keyId,
          plan,
          billingCycle,
          planName: PLAN_NAMES[plan],
          demo: order.demo || false,
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Create order failed:', error);
      return res.status(500).json({
        error: {
          code: 'ORDER_CREATION_FAILED',
          message: 'Failed to create payment order. Please try again.',
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Verify Razorpay payment signature and activate subscription
   * POST /api/v1/subscription/verify-payment
   */
  async verifyPayment(req, res) {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        plan,
        billingCycle = 'monthly',
        demo = false,
      } = req.body;

      const userId = req.userId;

      if (!razorpay_order_id || !razorpay_payment_id) {
        return res.status(400).json({
          error: {
            code: 'MISSING_PAYMENT_DATA',
            message: 'Payment order ID and payment ID are required',
            timestamp: new Date().toISOString()
          }
        });
      }

      // Signature verification (skip for demo mode)
      if (!demo && razorpay_signature) {
        const generatedSignature = crypto
          .createHmac('sha256', config.razorpay.keySecret)
          .update(`${razorpay_order_id}|${razorpay_payment_id}`)
          .digest('hex');

        if (generatedSignature !== razorpay_signature) {
          logger.warn('Payment signature mismatch', { userId, razorpay_order_id });
          return res.status(400).json({
            error: {
              code: 'SIGNATURE_MISMATCH',
              message: 'Payment verification failed. Invalid signature.',
              timestamp: new Date().toISOString()
            }
          });
        }
      }

      // Calculate subscription period
      const now = new Date();
      let subscriptionEnd;
      if (billingCycle === 'yearly') {
        subscriptionEnd = new Date(now);
        subscriptionEnd.setFullYear(subscriptionEnd.getFullYear() + 1);
      } else {
        subscriptionEnd = new Date(now);
        subscriptionEnd.setMonth(subscriptionEnd.getMonth() + 1);
      }

      const amount = PLAN_PRICES[plan]?.[billingCycle] || 0;

      // Update user subscription in database
      const user = await User.findByIdAndUpdate(
        userId,
        {
          'subscription.currentPlan': plan,
          'subscription.subscriptionStatus': 'active',
          'subscription.paymentId': razorpay_payment_id,
          'subscription.orderId': razorpay_order_id,
          'subscription.amountPaid': amount,
          'subscription.billingCycle': billingCycle,
          'subscription.subscriptionStart': now,
          'subscription.subscriptionEnd': subscriptionEnd,
          'subscription.autoRenew': true,
          $push: {
            payments: {
              paymentId: razorpay_payment_id,
              orderId: razorpay_order_id,
              plan,
              amount,
              currency: 'INR',
              billingCycle,
              status: 'success',
              paidAt: now,
            }
          }
        },
        { new: true, select: '-password' }
      );

      if (!user) {
        return res.status(404).json({
          error: {
            code: 'USER_NOT_FOUND',
            message: 'User not found',
            timestamp: new Date().toISOString()
          }
        });
      }

      logger.info('Payment verified and subscription activated', {
        userId,
        plan,
        billingCycle,
        paymentId: razorpay_payment_id,
      });

      return res.status(200).json({
        success: true,
        message: `Your ${PLAN_NAMES[plan]} subscription has been activated!`,
        data: {
          subscription: user.subscription,
          user: user.toJSON(),
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Payment verification failed:', error);
      return res.status(500).json({
        error: {
          code: 'PAYMENT_VERIFICATION_FAILED',
          message: 'Payment verification failed. Please contact support.',
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Get current subscription details
   * GET /api/v1/subscription
   */
  async getSubscription(req, res) {
    try {
      const user = await User.findById(req.userId).select('subscription payments profile.name email');

      if (!user) {
        return res.status(404).json({
          error: {
            code: 'USER_NOT_FOUND',
            message: 'User not found',
            timestamp: new Date().toISOString()
          }
        });
      }

      const subscription = user.subscription || {
        currentPlan: 'free',
        subscriptionStatus: 'inactive',
        billingCycle: 'monthly',
        autoRenew: false,
      };

      return res.status(200).json({
        success: true,
        data: {
          subscription,
          payments: user.payments || [],
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get subscription failed:', error);
      return res.status(500).json({
        error: {
          code: 'FETCH_FAILED',
          message: 'Failed to fetch subscription details',
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Cancel subscription (sets to cancel at end of period)
   * POST /api/v1/subscription/cancel
   */
  async cancelSubscription(req, res) {
    try {
      const userId = req.userId;
      const user = await User.findById(userId);

      if (!user) {
        return res.status(404).json({
          error: {
            code: 'USER_NOT_FOUND',
            message: 'User not found',
            timestamp: new Date().toISOString()
          }
        });
      }

      const currentPlan = user.subscription?.currentPlan;

      if (currentPlan === 'free') {
        return res.status(400).json({
          error: {
            code: 'NO_ACTIVE_SUBSCRIPTION',
            message: 'No active subscription to cancel',
            timestamp: new Date().toISOString()
          }
        });
      }

      // Mark as cancelled but keep active until end of billing period
      await User.findByIdAndUpdate(userId, {
        'subscription.subscriptionStatus': 'cancelled',
        'subscription.autoRenew': false,
      });

      const subscriptionEnd = user.subscription?.subscriptionEnd;

      logger.info('Subscription cancelled', { userId, plan: currentPlan });

      return res.status(200).json({
        success: true,
        message: `Subscription cancelled. You retain access to ${PLAN_NAMES[currentPlan] || currentPlan} features until ${subscriptionEnd ? new Date(subscriptionEnd).toLocaleDateString('en-IN') : 'the end of your billing period'}.`,
        data: {
          cancelledAt: new Date(),
          accessUntil: subscriptionEnd,
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Cancel subscription failed:', error);
      return res.status(500).json({
        error: {
          code: 'CANCELLATION_FAILED',
          message: 'Failed to cancel subscription. Please try again.',
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Upgrade or downgrade subscription plan
   * POST /api/v1/subscription/change-plan
   */
  async changePlan(req, res) {
    try {
      const { newPlan, billingCycle = 'monthly' } = req.body;
      const userId = req.userId;

      if (!newPlan || !['free', 'pro', 'premium'].includes(newPlan)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_PLAN',
            message: 'Plan must be free, pro, or premium',
            timestamp: new Date().toISOString()
          }
        });
      }

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          error: {
            code: 'USER_NOT_FOUND',
            message: 'User not found',
            timestamp: new Date().toISOString()
          }
        });
      }

      const currentPlan = user.subscription?.currentPlan || 'free';

      // If downgrading to free, cancel immediately
      if (newPlan === 'free') {
        await User.findByIdAndUpdate(userId, {
          'subscription.currentPlan': 'free',
          'subscription.subscriptionStatus': 'inactive',
          'subscription.autoRenew': false,
          'subscription.subscriptionEnd': new Date(),
        });

        return res.status(200).json({
          success: true,
          message: 'Downgraded to Free plan successfully.',
          data: { newPlan: 'free' },
          timestamp: new Date().toISOString()
        });
      }

      // For upgrades/lateral moves, need to process payment first
      // Return info to initiate payment flow
      const amount = PLAN_PRICES[newPlan][billingCycle];

      return res.status(200).json({
        success: true,
        message: 'Please complete payment to change your plan',
        data: {
          requiresPayment: true,
          newPlan,
          billingCycle,
          amount,
          planName: PLAN_NAMES[newPlan],
          currentPlan,
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Change plan failed:', error);
      return res.status(500).json({
        error: {
          code: 'PLAN_CHANGE_FAILED',
          message: 'Failed to change plan. Please try again.',
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Get payment history
   * GET /api/v1/subscription/payments
   */
  async getPaymentHistory(req, res) {
    try {
      const user = await User.findById(req.userId).select('payments');

      if (!user) {
        return res.status(404).json({
          error: {
            code: 'USER_NOT_FOUND',
            message: 'User not found',
            timestamp: new Date().toISOString()
          }
        });
      }

      // Sort by date descending
      const payments = (user.payments || [])
        .sort((a, b) => new Date(b.paidAt) - new Date(a.paidAt));

      return res.status(200).json({
        success: true,
        data: {
          payments,
          total: payments.length,
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get payment history failed:', error);
      return res.status(500).json({
        error: {
          code: 'FETCH_FAILED',
          message: 'Failed to fetch payment history',
          timestamp: new Date().toISOString()
        }
      });
    }
  }
}

export default new SubscriptionController();
