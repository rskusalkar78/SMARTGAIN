// SmartGain - Payment Failed Page

import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, RefreshCw, HeadphonesIcon, ArrowLeft, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PaymentFailed() {
  const location = useLocation();
  const state = location.state as {
    plan?: string;
    error?: string;
  } | null;

  const errorMessage = state?.error || 'Your payment could not be processed.';
  const plan = state?.plan || 'pro';

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      {/* Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-red-500/10 blur-[80px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="relative z-10 text-center max-w-sm w-full"
      >
        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
          className="flex justify-center mb-6"
        >
          <div className="h-24 w-24 rounded-full bg-destructive/10 border-2 border-destructive/30 flex items-center justify-center">
            <XCircle className="h-12 w-12 text-destructive" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-2xl font-bold font-display mb-2">Payment Failed</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Don't worry — no charges were made to your account.
          </p>
        </motion.div>

        {/* Error Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-destructive/5 border border-destructive/20 rounded-2xl p-4 text-left"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-destructive mb-1">What went wrong</p>
              <p className="text-xs text-muted-foreground">{errorMessage}</p>
            </div>
          </div>
        </motion.div>

        {/* Common Reasons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 bg-card border border-border/60 rounded-2xl p-4 text-left"
        >
          <p className="text-xs font-semibold text-muted-foreground mb-2">Common reasons for failure:</p>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li>• Insufficient funds or card limit exceeded</li>
            <li>• Card blocked for online transactions</li>
            <li>• Network interruption during payment</li>
            <li>• Bank declined the transaction</li>
          </ul>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex flex-col gap-3"
        >
          <Link to="/pricing" state={{ selectedPlan: plan }}>
            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 hover:opacity-90 font-semibold">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </Link>

          <a href="mailto:support@smartgain.app?subject=Payment Failed">
            <Button variant="outline" className="w-full">
              <HeadphonesIcon className="h-4 w-4 mr-2" />
              Contact Support
            </Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-5"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            Return to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default PaymentFailed;
