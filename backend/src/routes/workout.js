import express from 'express';
import workoutController from '../controllers/workoutController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/v1/workout/current-plan or /api/v1/workout/plan
 * @desc    Get current workout plan for user
 * @access  Private
 */
router.get('/current-plan', authenticateToken, workoutController.getCurrentPlan);
router.get('/plan', authenticateToken, workoutController.getCurrentPlan);

/**
 * @route   POST /api/v1/workout/plan/generate
 * @desc    Generate a new workout plan for user
 * @access  Private
 */
router.post('/plan/generate', authenticateToken, workoutController.getCurrentPlan);

/**
 * @route   POST /api/v1/workout/log or /api/v1/workout/logs
 * @desc    Log workout session
 * @access  Private
 */
router.post('/log', authenticateToken, workoutController.logWorkout);
router.post('/logs', authenticateToken, workoutController.logWorkout);
router.get('/logs', authenticateToken, (req, res) => {
  res.status(200).json({ success: true, data: [] });
});

export default router;
