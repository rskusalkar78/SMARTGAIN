// SmartGain - Pricing Page
// Premium SaaS pricing page with Razorpay integration

import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  X,
  Zap,
  Crown,
  Dumbbell,
  ChevronDown,
  ChevronUp,
  Star,
  Shield,
  Clock,
  Users,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { subscriptionApi, loadRazorpayScript, openRazorpayCheckout } from '@/api/endpoints/subscription';
import { BillingCycle, SubscriptionPlan } from '@/api/types';

// ============================================================================
// Plan Data
// ============================================================================

const PLANS = [
  {
    id: 'free' as const,
    name: 'Free',
    icon: Dumbbell,
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for getting started on your fitness journey.',
    color: 'from-slate-500 to-slate-600',
    borderClass: 'border-border/60',
    badgeClass: '',
    popular: false,
    cta: 'Get Started Free',
    features: [
      { label: 'BMI Calculator', included: true },
      { label: 'BMR Calculator', included: true },
      { label: 'Daily Calorie Calculator', included: true },
      { label: 'Basic Meal Plan', included: true },
      { label: 'Basic Workout Plan', included: true },
      { label: 'Basic Progress Tracking', included: true },
      { label: 'AI Meal Planner', included: false },
      { label: 'AI Workout Generator', included: false },
      { label: 'Advanced Analytics', included: false },
      { label: 'PDF Reports', included: false },
      { label: 'Nutrition Insights', included: false },
      { label: 'Dietitian Support', included: false },
    ],
  },
  {
    id: 'pro' as const,
    name: 'SmartGain Pro',
    icon: Zap,
    monthlyPrice: 199,
    yearlyPrice: 1499,
    description: 'AI-powered tools for serious fitness enthusiasts.',
    color: 'from-orange-500 to-amber-500',
    borderClass: 'border-orange-500/60',
    badgeClass: 'bg-gradient-to-r from-orange-500 to-amber-500 text-white',
    popular: true,
    cta: 'Start Pro',
    features: [
      { label: 'Everything in Free', included: true },
      { label: 'AI Meal Planner', included: true },
      { label: 'AI Workout Generator', included: true },
      { label: 'Advanced Analytics', included: true },
      { label: 'PDF Reports', included: true },
      { label: 'Unlimited Progress Tracking', included: true },
      { label: 'Nutrition Insights', included: true },
      { label: 'Premium Dashboard', included: true },
      { label: 'Priority Support', included: false },
      { label: 'Family Accounts', included: false },
      { label: 'Dietitian Support', included: false },
      { label: 'Trainer Support', included: false },
    ],
  },
  {
    id: 'premium' as const,
    name: 'SmartGain Premium',
    icon: Crown,
    monthlyPrice: 499,
    yearlyPrice: 4999,
    description: 'The complete fitness ecosystem with expert support.',
    color: 'from-violet-500 to-purple-600',
    borderClass: 'border-violet-500/60',
    badgeClass: 'bg-gradient-to-r from-violet-500 to-purple-600 text-white',
    popular: false,
    cta: 'Go Premium',
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'Dietitian Support (Coming Soon)', included: true },
      { label: 'Personal Trainer Support (Coming Soon)', included: true },
      { label: 'Priority Support', included: true },
      { label: 'Family Accounts (up to 5)', included: true },
      { label: 'Early Access Features', included: true },
      { label: 'Custom Meal Plans', included: true },
      { label: 'Weekly Progress Calls', included: true },
      { label: 'Nutrition Analysis', included: true },
      { label: 'Body Composition Tracking', included: true },
      { label: 'Advanced Reports', included: true },
      { label: 'Dedicated Account Manager', included: true },
    ],
  },
];

const COMPARISON_FEATURES = [
  { label: 'BMI / BMR Calculator', free: true, pro: true, premium: true },
  { label: 'Daily Calorie Goal', free: true, pro: true, premium: true },
  { label: 'Basic Meal Plan', free: true, pro: true, premium: true },
  { label: 'Basic Workout Plan', free: true, pro: true, premium: true },
  { label: 'Progress Tracking', free: '30 days', pro: 'Unlimited', premium: 'Unlimited' },
  { label: 'AI Meal Planner', free: false, pro: true, premium: true },
  { label: 'AI Workout Generator', free: false, pro: true, premium: true },
  { label: 'Advanced Analytics', free: false, pro: true, premium: true },
  { label: 'PDF Export', free: false, pro: true, premium: true },
  { label: 'Nutrition Insights', free: false, pro: true, premium: true },
  { label: 'Priority Support', free: false, pro: false, premium: true },
  { label: 'Family Accounts', free: false, pro: false, premium: '5 users' },
  { label: 'Dietitian Support', free: false, pro: false, premium: 'Coming Soon' },
  { label: 'Personal Trainer', free: false, pro: false, premium: 'Coming Soon' },
  { label: 'Early Access Features', free: false, pro: false, premium: true },
];

const FAQS = [
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes, you can cancel your subscription at any time from your profile. You will retain access to premium features until the end of your current billing period, with no additional charges.',
  },
  {
    q: 'What payment methods are supported?',
    a: 'We accept all major payment methods via Razorpay including credit/debit cards (Visa, Mastercard, RuPay), UPI, net banking, and popular wallets like Paytm and PhonePe.',
  },
  {
    q: 'Is there a free trial for Pro or Premium?',
    a: 'Our Free plan gives you access to the core calculators and basic plans indefinitely. Upgrade to Pro or Premium at any time to unlock AI-powered features.',
  },
  {
    q: 'How much do I save with the yearly plan?',
    a: 'With the yearly Pro plan at ₹1,499, you save over ₹889 compared to monthly billing (₹199 × 12 = ₹2,388). That is more than 3 months free!',
  },
  {
    q: 'When will Dietitian and Trainer support be available?',
    a: 'Dietitian and Trainer support features are currently in development. Premium subscribers will get early access as soon as they launch. Your subscription price will not increase.',
  },
  {
    q: 'Is my payment information secure?',
    a: 'Absolutely. All payments are processed securely through Razorpay, a PCI-DSS Level 1 certified payment gateway. SmartGain never stores your card details.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Arjun Mehta',
    role: 'Software Engineer',
    plan: 'Pro',
    avatar: 'AM',
    rating: 5,
    text: 'The AI meal planner is incredible. It actually understands my Indian dietary preferences and gives me practical meals I can make at home. Gained 4kg in 2 months!',
  },
  {
    name: 'Priya Sharma',
    role: 'College Student',
    plan: 'Pro',
    avatar: 'PS',
    rating: 5,
    text: "Started on the Free plan and upgraded to Pro after a week. The AI workout generator adapts to my schedule perfectly. Best ₹199 I've ever spent.",
  },
  {
    name: 'Rahul Verma',
    role: 'Gym Trainer',
    plan: 'Premium',
    avatar: 'RV',
    rating: 5,
    text: "I use SmartGain Premium for myself and my clients. The advanced analytics and progress tracking are exactly what I needed. Waiting for the trainer support feature!",
  },
];

// ============================================================================
// Helper Components
// ============================================================================

const FeatureValue = ({ value }: { value: boolean | string }) => {
  if (value === false) return <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />;
  if (value === true) return <Check className="h-4 w-4 text-green-500 mx-auto" />;
  return <span className="text-xs text-muted-foreground font-medium">{value}</span>;
};

// ============================================================================
// Main Pricing Component
// ============================================================================

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { user, userPlan, isAuthenticated, updateSubscription } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSelectPlan = useCallback(async (planId: SubscriptionPlan) => {
    if (planId === 'free') {
      if (!isAuthenticated) {
        navigate('/register');
      } else {
        toast({ title: 'You are on the Free plan', description: 'Upgrade anytime to unlock premium features.' });
      }
      return;
    }

    if (!isAuthenticated) {
      navigate('/register', { state: { redirectTo: '/pricing', intendedPlan: planId } });
      return;
    }

    setLoadingPlan(planId);

    try {
      // 1. Create order on backend
      const orderData = await subscriptionApi.createOrder({
        plan: planId as 'pro' | 'premium',
        billingCycle,
      });

      // 2. Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded && !orderData.demo) {
        throw new Error('Failed to load payment gateway. Please try again.');
      }

      // 3. Open checkout
      const paymentResponse = await openRazorpayCheckout({
        orderId: orderData.orderId,
        amount: orderData.amount,
        currency: orderData.currency,
        keyId: orderData.keyId,
        planName: orderData.planName,
        userName: user?.name,
        userEmail: user?.email,
        demo: orderData.demo,
      });

      // 4. Verify payment
      const verifyResult = await subscriptionApi.verifyPayment({
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
        plan: planId as 'pro' | 'premium',
        billingCycle,
        demo: paymentResponse.demo,
      });

      // 5. Update auth context
      updateSubscription(verifyResult.subscription);

      // 6. Navigate to success page
      navigate('/payment/success', {
        state: {
          plan: planId,
          planName: orderData.planName,
          billingCycle,
          amount: orderData.amount,
          paymentId: paymentResponse.razorpay_payment_id,
        },
      });
    } catch (error: any) {
      if (error?.message === 'Payment cancelled by user') {
        toast({ title: 'Payment cancelled', description: 'Your payment was cancelled. No charges were made.' });
      } else {
        navigate('/payment/failed', {
          state: { plan: planId, error: error?.message || 'Payment failed' },
        });
      }
    } finally {
      setLoadingPlan(null);
    }
  }, [billingCycle, isAuthenticated, user, navigate, toast, updateSubscription]);

  const yearlyDiscount = (monthly: number, yearly: number) => {
    if (monthly === 0) return 0;
    const annualMonthly = monthly * 12;
    return Math.round(((annualMonthly - yearly) / annualMonthly) * 100);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ====================================================================
          HERO SECTION
      ==================================================================== */}
      <section className="relative overflow-hidden py-20 md:py-28">
        {/* Background */}
        <div className="absolute inset-0 landing-grid opacity-40" />
        <div className="absolute inset-0 landing-mesh" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-orange-500/20 to-amber-500/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="container relative px-4 mx-auto text-center">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">
              <Sparkles className="h-3 w-3" />
              Simple, Transparent Pricing
            </span>

            <h1 className="mt-4 text-4xl md:text-6xl font-bold font-display tracking-tight">
              Invest in your{' '}
              <span className="gradient-text">fitness journey</span>
            </h1>

            <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Start free forever. Upgrade when you're ready to unlock AI-powered meal planning, workout generation, and advanced analytics.
            </p>
          </motion.div>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-muted border border-border/60"
          >
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-background shadow-sm text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`relative px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                billingCycle === 'yearly'
                  ? 'bg-background shadow-sm text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Yearly
              <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400">
                SAVE 37%
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          PRICING CARDS
      ==================================================================== */}
      <section className="relative pb-24">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {PLANS.map((plan, i) => {
              const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
              const monthlyEquivalent = billingCycle === 'yearly' && plan.yearlyPrice > 0
                ? Math.round(plan.yearlyPrice / 12)
                : null;
              const discount = yearlyDiscount(plan.monthlyPrice, plan.yearlyPrice);
              const Icon = plan.icon;
              const isCurrentPlan = userPlan === plan.id;
              const isLoading = loadingPlan === plan.id;

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative rounded-3xl border-2 ${plan.borderClass} bg-card/80 backdrop-blur-sm overflow-hidden
                    transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated
                    ${plan.popular ? 'shadow-lg md:-mt-4 md:mb-4' : ''}
                  `}
                >
                  {/* Popular badge */}
                  {plan.popular && (
                    <div className="absolute top-0 inset-x-0 flex justify-center">
                      <span className={`px-4 py-1 text-xs font-bold tracking-wider rounded-b-xl ${plan.badgeClass}`}>
                        ⚡ MOST POPULAR
                      </span>
                    </div>
                  )}

                  <div className={`p-7 ${plan.popular ? 'pt-10' : ''}`}>
                    {/* Icon + Name */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.color}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold font-display text-lg leading-tight">{plan.name}</h3>
                        <p className="text-xs text-muted-foreground">{plan.description}</p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-end gap-1">
                        <span className="text-4xl font-bold font-display">
                          {price === 0 ? 'Free' : `₹${price.toLocaleString('en-IN')}`}
                        </span>
                        {price > 0 && (
                          <span className="text-muted-foreground text-sm mb-1.5">
                            /{billingCycle === 'yearly' ? 'year' : 'month'}
                          </span>
                        )}
                      </div>
                      {monthlyEquivalent && (
                        <p className="text-xs text-muted-foreground mt-1">
                          ≈ ₹{monthlyEquivalent}/month · {discount}% off
                        </p>
                      )}
                      {billingCycle === 'monthly' && plan.yearlyPrice > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Save ₹{((plan.monthlyPrice * 12) - plan.yearlyPrice).toLocaleString('en-IN')} with yearly
                        </p>
                      )}
                    </div>

                    {/* CTA Button */}
                    <Button
                      className={`w-full mb-6 font-semibold transition-all duration-200 ${
                        plan.popular
                          ? `bg-gradient-to-r ${plan.color} text-white border-0 hover:opacity-90 shadow-md`
                          : plan.id === 'premium'
                          ? `bg-gradient-to-r ${plan.color} text-white border-0 hover:opacity-90`
                          : 'variant-outline'
                      } ${isCurrentPlan ? 'opacity-60 cursor-default' : ''}`}
                      variant={plan.popular || plan.id === 'premium' ? 'default' : 'outline'}
                      onClick={() => !isCurrentPlan && handleSelectPlan(plan.id)}
                      disabled={isCurrentPlan || isLoading}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </span>
                      ) : isCurrentPlan ? (
                        '✓ Current Plan'
                      ) : (
                        plan.cta
                      )}
                    </Button>

                    {/* Features */}
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature.label} className="flex items-start gap-2.5">
                          {feature.included ? (
                            <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                          ) : (
                            <X className="h-4 w-4 text-muted-foreground/40 shrink-0 mt-0.5" />
                          )}
                          <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground/60'}`}>
                            {feature.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          TRUST BADGES
      ==================================================================== */}
      <section className="py-12 border-y border-border/40 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { icon: Shield, label: 'Secure Payments', sublabel: 'PCI-DSS Compliant' },
              { icon: Clock, label: 'Cancel Anytime', sublabel: 'No lock-in period' },
              { icon: Users, label: '10,000+ Users', sublabel: 'Across India' },
              { icon: Star, label: '4.9 / 5 Rating', sublabel: 'Based on user reviews' },
            ].map(({ icon: Icon, label, sublabel }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="text-xs text-muted-foreground">{sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          COMPARISON TABLE
      ==================================================================== */}
      <section className="py-20">
        <div className="container px-4 mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-label">
              <Check className="h-3 w-3" />
              Feature Comparison
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display">
              Everything you need, clearly laid out
            </h2>
          </motion.div>

          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/60 bg-muted/50">
                  <th className="text-left p-4 text-sm font-semibold text-muted-foreground w-1/2">Feature</th>
                  <th className="p-4 text-sm font-semibold text-center">Free</th>
                  <th className="p-4 text-sm font-semibold text-center">
                    <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400">
                      <Zap className="h-3.5 w-3.5" /> Pro
                    </span>
                  </th>
                  <th className="p-4 text-sm font-semibold text-center">
                    <span className="inline-flex items-center gap-1 text-violet-600 dark:text-violet-400">
                      <Crown className="h-3.5 w-3.5" /> Premium
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((feature, i) => (
                  <tr
                    key={feature.label}
                    className={`border-b border-border/40 transition-colors hover:bg-muted/30 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                  >
                    <td className="p-4 text-sm">{feature.label}</td>
                    <td className="p-4 text-center"><FeatureValue value={feature.free} /></td>
                    <td className="p-4 text-center"><FeatureValue value={feature.pro} /></td>
                    <td className="p-4 text-center"><FeatureValue value={feature.premium} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ====================================================================
          TESTIMONIALS
      ==================================================================== */}
      <section className="py-20 bg-muted/30 border-y border-border/40">
        <div className="container px-4 mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-label">
              <Star className="h-3 w-3" />
              User Stories
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display">
              Loved by fitness enthusiasts
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full feature-card">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role} · {testimonial.plan} Plan</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FAQ
      ==================================================================== */}
      <section className="py-20">
        <div className="container px-4 mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-label">FAQ</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display">
              Frequently asked questions
            </h2>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left p-5 rounded-2xl border border-border/60 bg-card/80 hover:bg-card transition-all duration-200 hover:border-border"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-semibold text-sm">{faq.q}</span>
                    {openFaq === i ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                  </div>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FINAL CTA
      ==================================================================== */}
      <section className="py-20 border-t border-border/40">
        <div className="container px-4 mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 p-10 shadow-xl">
              <div className="absolute -top-10 -right-10 h-40 w-40 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 bg-white/10 rounded-full blur-3xl" />
              <div className="relative">
                <Zap className="h-12 w-12 text-white mx-auto mb-4" />
                <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-3">
                  Start your transformation today
                </h2>
                <p className="text-white/80 text-sm mb-8">
                  Join 10,000+ users achieving their fitness goals with SmartGain Pro.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-white/90 font-bold px-8"
                    onClick={() => handleSelectPlan('pro')}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Try Pro — ₹199/month
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10"
                    onClick={() => handleSelectPlan('free')}
                  >
                    Start Free
                  </Button>
                </div>
                <p className="text-white/60 text-xs mt-4">No credit card required for Free plan · Cancel Pro anytime</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default Pricing;
