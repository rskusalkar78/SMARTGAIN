import progressTracker from '../services/progress/progressTracker.js';
import BodyStats from '../models/BodyStats.js';

class ProgressController {
  /**
   * Get progress analytics for user
   * GET /api/v1/progress/analytics
   */
  async getAnalytics(req, res) {
    try {
      const userId = req.userId;
      const period = req.query.period || 'monthly'; // weekly or monthly
      
      // Validate period
      if (!['weekly', 'monthly'].includes(period)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_PERIOD',
            message: 'Period must be either "weekly" or "monthly"',
            timestamp: new Date().toISOString()
          }
        });
      }
      
      // Generate progress report
      const progressReport = await progressTracker.generateProgressReport(userId, period);
      
      res.status(200).json({
        success: true,
        data: progressReport,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: {
          code: 'ANALYTICS_FETCH_FAILED',
          message: error.message,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Get weight logs for user
   * GET /api/v1/progress/weight
   */
  async getWeightLogs(req, res) {
    try {
      const userId = req.userId;
      const stats = await BodyStats.find({ userId }).sort({ date: 1 });
      
      // Format response to match the frontend expectations
      res.status(200).json({
        success: true,
        data: stats.map(stat => ({
          id: stat._id,
          userId: stat.userId,
          weight: stat.weight,
          bodyFat: stat.bodyFat,
          measurements: stat.measurements,
          notes: stat.notes,
          timestamp: stat.date.toISOString(),
          createdAt: stat.createdAt.toISOString()
        })),
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: {
          code: 'WEIGHT_LOGS_FETCH_FAILED',
          message: error.message,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Get the latest weight log
   * GET /api/v1/progress/weight/latest
   */
  async getLatestWeight(req, res) {
    try {
      const userId = req.userId;
      const stat = await BodyStats.findOne({ userId }).sort({ date: -1 });
      
      if (!stat) {
        return res.status(200).json({
          success: true,
          data: null,
          timestamp: new Date().toISOString()
        });
      }

      res.status(200).json({
        success: true,
        data: {
          id: stat._id,
          userId: stat.userId,
          weight: stat.weight,
          bodyFat: stat.bodyFat,
          measurements: stat.measurements,
          notes: stat.notes,
          timestamp: stat.date.toISOString(),
          createdAt: stat.createdAt.toISOString()
        },
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: {
          code: 'LATEST_WEIGHT_FETCH_FAILED',
          message: error.message,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Log user weight and measurements
   * POST /api/v1/progress/weight
   */
  async logWeight(req, res) {
    try {
      const userId = req.userId;
      const { weight, bodyFat, measurements, notes, timestamp } = req.body;

      if (!weight) {
        return res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Weight is required',
            timestamp: new Date().toISOString()
          }
        });
      }

      const bodyStats = new BodyStats({
        userId,
        date: timestamp ? new Date(timestamp) : new Date(),
        weight,
        bodyFat: bodyFat || null,
        measurements: measurements || {},
        notes: notes || ''
      });

      await bodyStats.save();

      res.status(201).json({
        success: true,
        data: {
          id: bodyStats._id,
          userId: bodyStats.userId,
          weight: bodyStats.weight,
          bodyFat: bodyStats.bodyFat,
          measurements: bodyStats.measurements,
          notes: bodyStats.notes,
          timestamp: bodyStats.date.toISOString(),
          createdAt: bodyStats.createdAt.toISOString()
        },
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: {
          code: 'WEIGHT_LOG_FAILED',
          message: error.message,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  /**
   * Delete a weight log
   * DELETE /api/v1/progress/weight/:id
   */
  async deleteWeightLog(req, res) {
    try {
      const userId = req.userId;
      const { id } = req.params;

      const deleted = await BodyStats.findOneAndDelete({ _id: id, userId });
      if (!deleted) {
        return res.status(404).json({
          error: {
            code: 'WEIGHT_LOG_NOT_FOUND',
            message: 'Weight log not found or access denied',
            timestamp: new Date().toISOString()
          }
        });
      }

      res.status(200).json({
        success: true,
        message: 'Weight log deleted successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: {
          code: 'WEIGHT_LOG_DELETE_FAILED',
          message: error.message,
          timestamp: new Date().toISOString()
        }
      });
    }
  }
}

export default new ProgressController();
