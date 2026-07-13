import express from 'express';
import progressController from '../controllers/progressController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/v1/progress/analytics
 * @desc    Get progress analytics for user
 * @access  Private
 */
router.get('/analytics', authenticateToken, progressController.getAnalytics);

/**
 * @route   GET /api/v1/progress/weight
 * @desc    Get weight logs for user
 * @access  Private
 */
router.get('/weight', authenticateToken, progressController.getWeightLogs);

/**
 * @route   GET /api/v1/progress/weight/latest
 * @desc    Get the latest weight log
 * @access  Private
 */
router.get('/weight/latest', authenticateToken, progressController.getLatestWeight);

/**
 * @route   POST /api/v1/progress/weight
 * @desc    Log user weight and measurements
 * @access  Private
 */
router.post('/weight', authenticateToken, progressController.logWeight);

/**
 * @route   DELETE /api/v1/progress/weight/:id
 * @desc    Delete a weight log
 * @access  Private
 */
router.delete('/weight/:id', authenticateToken, progressController.deleteWeightLog);

export default router;
