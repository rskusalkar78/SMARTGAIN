/**
 * SmartGain - Subscription Routes
 * All endpoints for subscription management and Razorpay payment processing
 */

import express from 'express';
import subscriptionController from '../controllers/subscriptionController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   POST /api/v1/subscription/create-order
 * @desc    Create a Razorpay order for plan purchase
 * @access  Private
 * @body    { plan: 'pro'|'premium', billingCycle: 'monthly'|'yearly' }
 */
router.post('/create-order', authenticateToken, subscriptionController.createOrder);

/**
 * @route   POST /api/v1/subscription/verify-payment
 * @desc    Verify Razorpay payment signature and activate subscription
 * @access  Private
 * @body    { razorpay_order_id, razorpay_payment_id, razorpay_signature, plan, billingCycle }
 */
router.post('/verify-payment', authenticateToken, subscriptionController.verifyPayment);

/**
 * @route   GET /api/v1/subscription
 * @desc    Get current subscription details
 * @access  Private
 */
router.get('/', authenticateToken, subscriptionController.getSubscription);

/**
 * @route   POST /api/v1/subscription/cancel
 * @desc    Cancel current subscription (access retained until end of period)
 * @access  Private
 */
router.post('/cancel', authenticateToken, subscriptionController.cancelSubscription);

/**
 * @route   POST /api/v1/subscription/change-plan
 * @desc    Upgrade or downgrade subscription plan
 * @access  Private
 * @body    { newPlan: 'free'|'pro'|'premium', billingCycle: 'monthly'|'yearly' }
 */
router.post('/change-plan', authenticateToken, subscriptionController.changePlan);

/**
 * @route   GET /api/v1/subscription/payments
 * @desc    Get payment history
 * @access  Private
 */
router.get('/payments', authenticateToken, subscriptionController.getPaymentHistory);

export default router;
