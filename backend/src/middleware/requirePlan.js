/**
 * SmartGain - Plan-based Access Control Middleware
 * Protects premium features based on user subscription plan
 */

// Plan hierarchy for access control
const PLAN_HIERARCHY = {
  free: 0,
  pro: 1,
  premium: 2,
};

/**
 * Middleware factory that requires a minimum subscription plan
 * Must be used AFTER authenticateToken middleware
 *
 * @param {string[]} allowedPlans - Array of plans allowed to access this route
 * @returns Express middleware function
 *
 * @example
 * router.get('/ai-meal-plan', authenticateToken, requirePlan(['pro', 'premium']), controller.getMealPlan);
 */
export const requirePlan = (allowedPlans = ['pro', 'premium']) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          error: {
            code: 'AUTHENTICATION_REQUIRED',
            message: 'Authentication is required',
            timestamp: new Date().toISOString()
          }
        });
      }

      // Get user's current plan (default to free if not set)
      const userPlan = user.subscription?.currentPlan || 'free';
      const subscriptionStatus = user.subscription?.subscriptionStatus || 'inactive';

      // Check if plan is valid and active
      const userPlanLevel = PLAN_HIERARCHY[userPlan] ?? 0;
      const maxAllowedLevel = Math.max(...allowedPlans.map(p => PLAN_HIERARCHY[p] ?? 0));

      // Allow access if user has sufficient plan level
      if (userPlanLevel >= maxAllowedLevel) {
        // If user has a paid plan, also verify subscription is active (not cancelled/expired)
        if (userPlan !== 'free') {
          const now = new Date();
          const subscriptionEnd = user.subscription?.subscriptionEnd;

          // Check if subscription has expired
          if (subscriptionEnd && new Date(subscriptionEnd) < now) {
            return res.status(403).json({
              error: {
                code: 'SUBSCRIPTION_EXPIRED',
                message: 'Your subscription has expired. Please renew to access premium features.',
                currentPlan: userPlan,
                requiredPlans: allowedPlans,
                upgradeRequired: true,
                timestamp: new Date().toISOString()
              }
            });
          }

          // Check if subscription is cancelled (but not yet expired)
          if (subscriptionStatus === 'cancelled' && subscriptionEnd && new Date(subscriptionEnd) < now) {
            return res.status(403).json({
              error: {
                code: 'SUBSCRIPTION_CANCELLED',
                message: 'Your subscription has been cancelled. Please subscribe to access premium features.',
                currentPlan: userPlan,
                requiredPlans: allowedPlans,
                upgradeRequired: true,
                timestamp: new Date().toISOString()
              }
            });
          }
        }

        return next();
      }

      // User doesn't have sufficient plan
      return res.status(403).json({
        error: {
          code: 'PLAN_UPGRADE_REQUIRED',
          message: `This feature requires a ${allowedPlans.join(' or ')} subscription. Please upgrade your plan.`,
          currentPlan: userPlan,
          requiredPlans: allowedPlans,
          upgradeRequired: true,
          upgradeUrl: '/pricing',
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      return res.status(500).json({
        error: {
          code: 'PLAN_CHECK_FAILED',
          message: 'Failed to verify subscription plan',
          timestamp: new Date().toISOString()
        }
      });
    }
  };
};

/**
 * Helper middleware: requires at least Pro plan
 */
export const requirePro = requirePlan(['pro', 'premium']);

/**
 * Helper middleware: requires Premium plan only
 */
export const requirePremium = requirePlan(['premium']);
