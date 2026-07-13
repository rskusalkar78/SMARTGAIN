// SmartGain - Payment Success Page

import { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Crown, ArrowRight, Dumbbell, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PLAN_CONFIG: Record<string, { name: string; icon: any; color: string; nextSteps: string[] }> = {
  pro: {
    name: 'SmartGain Pro',
    icon: Zap,
    color: 'from-orange-500 to-amber-500',
    nextSteps: [
      'Try the AI Meal Planner for personalized nutrition',
      'Generate your AI-powered Workout Plan',
      'Explore Advanced Analytics in Progress',
      'Check your Premium Dashboard stats',
    ],
  },
  premium: {
    name: 'SmartGain Premium',
    icon: Crown,
    color: 'from-violet-500 to-purple-600',
    nextSteps: [
      'Explore all Pro features now unlocked',
      'Set up Family Accounts for your household',
      'Check your priority support channel',
      'Get notified when Dietitian Support launches',
    ],
  },
};

// Confetti particle component
const ConfettiParticle = ({ delay, x, color }: { delay: number; x: number; color: string }) => (
  <motion.div
    className={`absolute top-0 w-2 h-2 rounded-sm ${color}`}
    style={{ left: `${x}%` }}
    initial={{ y: -20, opacity: 1, rotate: 0 }}
    animate={{ y: '100vh', opacity: 0, rotate: 720, x: [0, (Math.random() - 0.5) * 100] }}
    transition={{ duration: 3 + Math.random() * 2, delay, ease: 'easeIn' }}
  />
);

export function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as {
    plan?: string;
    planName?: string;
    billingCycle?: string;
    amount?: number;
    paymentId?: string;
  } | null;

  const plan = state?.plan || 'pro';
  const planConfig = PLAN_CONFIG[plan] || PLAN_CONFIG.pro;
  const Icon = planConfig.icon;

  const confettiColors = [
    'bg-orange-400', 'bg-amber-400', 'bg-green-400',
    'bg-blue-400', 'bg-violet-400', 'bg-pink-400',
  ];

  const confetti = Array.from({ length: 30 }, (_, i) => ({
    delay: (i * 0.1) % 1.5,
    x: Math.random() * 100,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden px-4">
      {/* Confetti */}
      {confetti.map((p, i) => (
        <ConfettiParticle key={i} {...p} />
      ))}

      {/* Background glow */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-r ${planConfig.color} opacity-10 blur-[100px] rounded-full pointer-events-none`} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
        className="relative z-10 text-center max-w-md w-full"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 15 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <div className={`h-24 w-24 rounded-full bg-gradient-to-br ${planConfig.color} flex items-center justify-center shadow-xl`}>
              <Icon className="h-12 w-12 text-white" />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-2 -right-2 h-9 w-9 rounded-full bg-green-500 flex items-center justify-center shadow-md border-2 border-background"
            >
              <CheckCircle className="h-5 w-5 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h1 className="text-3xl font-bold font-display mb-2">
            Welcome to {planConfig.name}! 🎉
          </h1>
          <p className="text-muted-foreground mb-1">
            Payment successful. Your subscription is now active.
          </p>
          {state?.amount && (
            <p className="text-xs text-muted-foreground">
              ₹{(state.amount / 100).toLocaleString('en-IN')} charged · {state.billingCycle} plan
              {state.paymentId && ` · ID: ${state.paymentId.slice(-8)}`}
            </p>
          )}
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-card border border-border/60 rounded-2xl p-5 text-left"
        >
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className={`h-5 w-5 rounded-md bg-gradient-to-br ${planConfig.color} flex items-center justify-center`}>
              <ArrowRight className="h-3 w-3 text-white" />
            </span>
            What to explore next
          </h3>
          <ul className="space-y-2.5">
            {planConfig.nextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {step}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 flex flex-col gap-3"
        >
          <Link to="/app/dashboard">
            <Button className={`w-full bg-gradient-to-r ${planConfig.color} text-white border-0 hover:opacity-90 font-semibold`}>
              <Dumbbell className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/app/nutrition/plan">
            <Button variant="outline" className="w-full">
              Try AI Meal Planner
            </Button>
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-5 text-xs text-muted-foreground"
        >
          A receipt has been sent to your email. Manage your subscription in{' '}
          <Link to="/app/profile" className="text-primary hover:underline">Profile → Subscription</Link>.
        </motion.p>
      </motion.div>
    </div>
  );
}

export default PaymentSuccess;
