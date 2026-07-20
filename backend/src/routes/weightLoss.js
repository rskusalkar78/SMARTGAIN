// SmartGain Backend - Weight Loss Express Routes
import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { submitOnboarding, getDashboardSummary, generateAiAdvice } from '../controllers/weightLossController.js';

const router = express.Router();

router.post('/onboarding', authenticateToken, submitOnboarding);
router.get('/dashboard', authenticateToken, getDashboardSummary);
router.post('/ai/advice', authenticateToken, generateAiAdvice);

export default router;
