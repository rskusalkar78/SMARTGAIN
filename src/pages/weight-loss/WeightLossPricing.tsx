// SmartGain Frontend - Weight Loss Pricing Page
// Subscription plans (Free, Pro ₹199/mo, Premium ₹499/mo) with 7-day trial and Razorpay test mode integration

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Check, Sparkles, Zap, Crown, Shield, ArrowRight, Star, AlertCircle, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Footer } from '@/components/landing/Footer';
import { paymentApi } from '@/api/endpoints/subscription';

export const WeightLossPricing: React.FC = () => {
  const { user, isPro, isPremium, userPlan, updateSubscription } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  // Razorpay integration function
  const handleSubscribe = async (plan: 'pro' | 'premium') => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please login or register to subscribe to a plan.',
      });
      navigate('/login');
      return;
    }

    try {
      setLoadingPlan(plan);
      
      // Call backend create order API
      const orderData = await paymentApi.createOrder({
        plan,
        billingCycle,
      });

      // Check if Razorpay SDK is available
      if (typeof window !== 'undefined' && (window as any).Razorpay) {
        const options = {
          key: orderData.keyId || 'rzp_test_demo',
          amount: orderData.amount,
          currency: orderData.currency,
          name: 'SmartGain Weight Loss',
          description: `${plan.toUpperCase()} Plan Subscription (7-Day Trial Included)`,
          order_id: orderData.orderId,
          handler: async (response: any) => {
            try {
              // Verify payment on backend
              const verification = await paymentApi.verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                plan,
                billingCycle,
              });

              if (verification.subscription) {
                updateSubscription(verification.subscription);
                toast({
                  title: '🎉 Subscription Activated!',
                  description: `Welcome to SmartGain Weight Loss ${plan.toUpperCase()}!`,
                });
                navigate('/app/weight-loss/dashboard');
              }
            } catch (err: any) {
              toast({
                title: 'Payment Verification Failed',
                description: err.message || 'Verification error occurred.',
                variant: 'destructive',
              });
            }
          },
          prefill: {
            name: user.name,
            email: user.email,
          },
          theme: {
            color: '#06b6d4',
          },
        };

        const razorpayInstance = new (window as any).Razorpay(options);
        razorpayInstance.open();
      } else {
        // Fallback test mode simulation
        toast({
          title: 'Demo Test Mode Active',
          description: 'Simulating Razorpay test mode payment approval...',
        });

        setTimeout(async () => {
          try {
            const verification = await paymentApi.verifyPayment({
              razorpay_order_id: orderData.orderId,
              razorpay_payment_id: 'pay_demo_' + Date.now(),
              plan,
              billingCycle,
              demo: true,
            });

            if (verification.subscription) {
              updateSubscription(verification.subscription);
              toast({
                title: '🎉 Plan Activated (Test Mode)',
                description: `Successfully upgraded to ${plan.toUpperCase()} plan!`,
              });
              navigate('/app/weight-loss/dashboard');
            }
          } catch (e: any) {
            toast({
              title: 'Test Activation Error',
              description: e.message || 'Failed to simulate payment.',
              variant: 'destructive',
            });
          } finally {
            setLoadingPlan(null);
          }
        }, 1200);
      }
    } catch (error: any) {
      toast({
        title: 'Order Creation Failed',
        description: error.message || 'Could not initiate checkout session.',
        variant: 'destructive',
      });
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/weight-loss" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white font-bold">
              ⚡
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              SmartGain Weight Loss
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link to="/app/weight-loss/dashboard">
              <Button variant="outline" size="sm" className="border-teal-500/30 text-teal-400">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="py-16 text-center space-y-4 max-w-3xl mx-auto px-4">
        <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/30 px-3 py-1 text-xs">
          7-Day Risk Free Trial On All Paid Plans
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Flexible Plans for Every <br />
          <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Fat Loss Goal
          </span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg">
          Transparent pricing with Razorpay integration. Upgrade or cancel anytime with zero hidden fees.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className={`w-12 h-6 rounded-full p-1 transition-colors ${billingCycle === 'yearly' ? 'bg-teal-500' : 'bg-muted'}`}
          >
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground'}`}>
            Yearly Billing <span className="text-xs text-teal-400 font-bold">(Save 20%)</span>
          </span>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="pb-24 container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* FREE PLAN */}
          <Card className="border-border/60 bg-card/40 flex flex-col justify-between relative">
            <CardHeader className="space-y-2">
              <CardTitle className="text-xl font-bold flex items-center justify-between">
                FREE PLAN
                <Badge variant="outline">Included</Badge>
              </CardTitle>
              <CardDescription>Essential tools to kickstart your calorie deficit.</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-extrabold">₹0</span>
                <span className="text-muted-foreground text-sm"> / forever</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 flex-1 text-sm">
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> BMI & BMR Calculators</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Daily Calorie Deficit Estimator</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Basic Meal Suggestions</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Basic Home Workout Routines</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> 30-Day Weight Tracking Logs</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Water Intake Tracker</div>
            </CardContent>

            <CardFooter className="pt-6">
              <Button variant="outline" className="w-full" disabled={userPlan === 'free'}>
                {userPlan === 'free' ? 'Current Active Plan' : 'Free Default'}
              </Button>
            </CardFooter>
          </Card>

          {/* PRO PLAN */}
          <Card className="border-teal-500/50 bg-gradient-to-b from-teal-950/20 to-card/60 flex flex-col justify-between relative shadow-xl shadow-teal-500/10">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold text-xs rounded-full shadow">
              MOST POPULAR (7-DAY TRIAL)
            </div>

            <CardHeader className="space-y-2 pt-8">
              <CardTitle className="text-xl font-bold flex items-center justify-between">
                PRO PLAN
                <Sparkles className="h-5 w-5 text-teal-400" />
              </CardTitle>
              <CardDescription>AI-powered meal generation and smart analytics.</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-extrabold text-teal-400">
                  {billingCycle === 'yearly' ? '₹159' : '₹199'}
                </span>
                <span className="text-muted-foreground text-sm"> / month</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 flex-1 text-sm">
              <div className="flex items-center gap-2 font-medium"><Check className="h-4 w-4 text-teal-400" /> <strong>Everything in Free</strong></div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> AI Calorie Deficit Meal Planner</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> AI Workout Plan Generator</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Unlimited Log Retention</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Advanced Interactive Analytics</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Smart Reminders & Notifications</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-400" /> Weekly & Monthly Reports (PDF / CSV)</div>
            </CardContent>

            <CardFooter className="pt-6">
              <Button
                onClick={() => handleSubscribe('pro')}
                disabled={loadingPlan === 'pro' || isPro}
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold shadow-md shadow-teal-500/20"
              >
                {loadingPlan === 'pro' ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : userPlan === 'pro' ? (
                  'Current Pro Plan'
                ) : (
                  'Start 7-Day Free Trial'
                )}
              </Button>
            </CardFooter>
          </Card>

          {/* PREMIUM PLAN */}
          <Card className="border-amber-500/50 bg-gradient-to-b from-amber-950/20 to-card/60 flex flex-col justify-between relative shadow-xl shadow-amber-500/10">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-xs rounded-full shadow">
              ULTIMATE ALL-ACCESS
            </div>

            <CardHeader className="space-y-2 pt-8">
              <CardTitle className="text-xl font-bold flex items-center justify-between">
                PREMIUM PLAN
                <Crown className="h-5 w-5 text-amber-400" />
              </CardTitle>
              <CardDescription>Personal AI coach chatbot and transformation suite.</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-extrabold text-amber-400">
                  {billingCycle === 'yearly' ? '₹399' : '₹499'}
                </span>
                <span className="text-muted-foreground text-sm"> / month</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 flex-1 text-sm">
              <div className="flex items-center gap-2 font-medium"><Check className="h-4 w-4 text-amber-400" /> <strong>Everything in Pro</strong></div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> 24/7 AI Fitness Coach Chatbot</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> 3D Body Transformation Simulator</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> Progress Photo Comparison Gallery</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> Recovery & Sleep Quality Tracker</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> Grocery Planner & Recipe Generator</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> Full Exercise Video HD Library</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-400" /> Family Account Profiles (Up to 4)</div>
            </CardContent>

            <CardFooter className="pt-6">
              <Button
                onClick={() => handleSubscribe('premium')}
                disabled={loadingPlan === 'premium' || isPremium}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-md shadow-amber-500/20"
              >
                {loadingPlan === 'premium' ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : isPremium ? (
                  'Current Premium Plan'
                ) : (
                  'Start 7-Day Free Trial'
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default WeightLossPricing;
