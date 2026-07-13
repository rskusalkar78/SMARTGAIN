// SmartGain - Premium Feature Gate Component
// Shows a lock overlay with upgrade CTA for features requiring paid plans

import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Sparkles, Zap, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { SubscriptionPlan } from '@/api/types';

// ============================================================================
// Types
// ============================================================================

interface PremiumFeatureGateProps {
  /** The minimum plan required to access this feature */
  requiredPlan?: Exclude<SubscriptionPlan, 'free'>;
  /** Feature name to show in the lock message */
  featureName?: string;
  /** Children to render when user has access */
  children: React.ReactNode;
  /** If true, render children blurred instead of replacing them */
  blur?: boolean;
  /** Custom message to show */
  message?: string;
}

// ============================================================================
// Plan Config
// ============================================================================

const PLAN_CONFIG = {
  pro: {
    icon: Zap,
    label: 'SmartGain Pro',
    color: 'from-orange-500 to-amber-500',
    badge: 'PRO',
    badgeClass: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    price: '₹199/month',
  },
  premium: {
    icon: Crown,
    label: 'SmartGain Premium',
    color: 'from-violet-500 to-purple-600',
    badge: 'PREMIUM',
    badgeClass: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
    price: '₹499/month',
  },
};

// ============================================================================
// Component
// ============================================================================

const PremiumFeatureGate: React.FC<PremiumFeatureGateProps> = ({
  requiredPlan = 'pro',
  featureName = 'this feature',
  children,
  blur = false,
  message,
}) => {
  const { userPlan, isPro, isPremium } = useAuth();

  // Check if user has access
  const hasAccess =
    requiredPlan === 'premium' ? isPremium : isPro;

  if (hasAccess) {
    return <>{children}</>;
  }

  const plan = PLAN_CONFIG[requiredPlan];
  const Icon = plan.icon;

  if (blur) {
    return (
      <div className="relative">
        {/* Blurred children */}
        <div className="pointer-events-none select-none blur-sm opacity-50">
          {children}
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center rounded-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center p-6"
          >
            <div className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.color}`}>
              <Lock className="h-7 w-7 text-white" />
            </div>
            <p className="text-sm font-semibold text-foreground mb-1">
              Unlock with {plan.label}
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              {message || `${featureName} is available on ${plan.label}`}
            </p>
            <Link to="/pricing">
              <Button size="sm" className={`bg-gradient-to-r ${plan.color} text-white border-0 hover:opacity-90`}>
                <Sparkles className="h-3 w-3 mr-1.5" />
                Upgrade to {plan.label}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  // Full gate (replace content)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-2xl border border-dashed border-border/60 bg-muted/30 dark:bg-muted/10"
    >
      {/* Gradient background blob */}
      <div
        className={`absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${plan.color} opacity-10 blur-3xl pointer-events-none`}
      />
      <div
        className={`absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-gradient-to-br ${plan.color} opacity-10 blur-3xl pointer-events-none`}
      />

      <div className="relative flex flex-col items-center justify-center py-16 px-8 text-center">
        {/* Lock Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
          className={`mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${plan.color} shadow-lg`}
        >
          <Lock className="h-10 w-10 text-white" />
        </motion.div>

        {/* Badge */}
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-4 ${plan.badgeClass}`}>
          <Icon className="h-3 w-3" />
          {plan.badge} FEATURE
        </span>

        {/* Title */}
        <h3 className="text-xl font-bold font-display mb-2">
          Upgrade to access {featureName}
        </h3>

        {/* Message */}
        <p className="text-sm text-muted-foreground max-w-sm mb-6">
          {message ||
            `${featureName} is a premium feature available exclusively on the ${plan.label} plan. Upgrade to unlock AI-powered tools and advanced analytics.`}
        </p>

        {/* Current plan info */}
        <p className="text-xs text-muted-foreground mb-5">
          You are currently on the{' '}
          <span className="font-semibold capitalize">{userPlan}</span> plan.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Link to="/pricing">
            <Button
              className={`bg-gradient-to-r ${plan.color} text-white border-0 hover:opacity-90 shadow-md hover:shadow-lg transition-all duration-200 px-6`}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Upgrade to {plan.label}
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              View all plans
            </Button>
          </Link>
        </div>

        {/* Price hint */}
        <p className="text-xs text-muted-foreground mt-4">
          Starting at <span className="font-medium text-foreground">{plan.price}</span> · Cancel anytime
        </p>
      </div>
    </motion.div>
  );
};

export default PremiumFeatureGate;
