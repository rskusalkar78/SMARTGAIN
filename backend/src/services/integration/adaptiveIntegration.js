import { analyzeProgressAndAdapt, createAdaptation } from '../adaptive/adaptiveIntelligence.js';
import progressTracker from '../progress/progressTracker.js';
import AdaptationLog from '../../models/AdaptationLog.js';
import User from '../../models/User.js';
import logger from '../../utils/logger.js';

/**
 * Perform adaptive analysis and apply adjustments
 * @param {string} userId - User ID
 * @returns {Object} Adaptation results
 */
export async function performAdaptiveAnalysis(userId) {
  try {
    // Run progress analysis and get recommendations
    const adaptationResult = await analyzeProgressAndAdapt(userId);

    // Create adaptation log if analysis warrants adjustments
    const adaptation = await createAdaptation(userId, adaptationResult);

    // Apply adaptation immediately to update user calculations
    if (adaptation) {
      await adaptation.applyToUser();
      logger.info('Adaptive adjustments applied immediately', {
        userId,
        trigger: adaptation.trigger,
        calorieAdjustment: adaptation.changes.calorieAdjustment
      });
    }

    return adaptationResult;
  } catch (error) {
    logger.error('Failed to perform adaptive analysis', {
      userId,
      error: error.message
    });
    throw error;
  }
}

/**
 * Check if user needs adaptive analysis
 * @param {string} userId - User ID
 * @returns {boolean} Whether analysis is needed
 */
export async function needsAdaptiveAnalysis(userId) {
  try {
    // Check last adaptation log
    const lastAdaptation = await AdaptationLog.findOne({ userId })
      .sort({ createdAt: -1 })
      .limit(1);

    if (!lastAdaptation) {
      return true; // Never analyzed before
    }

    // Run analysis weekly
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return lastAdaptation.createdAt < oneWeekAgo;
  } catch (error) {
    logger.error('Failed to check adaptive analysis need', {
      userId,
      error: error.message
    });
    return false;
  }
}
