const DailyLogService = require('../services/dailyLogService');

/**
 * DailyLog Controller - handles HTTP request/response for daily log endpoints
 */
const DailyLogController = {
  /**
   * POST /api/logs/checkin
   * Submit a daily check-in with habit completions and mood
   */
  submitCheckIn(req, res, next) {
    try {
      const { habitCompletions, moodRating } = req.body;
      const result = DailyLogService.submitCheckIn(
        req.user.id, 
        habitCompletions, 
        moodRating
      );
      
      res.json({
        message: 'Check-in recorded successfully',
        logs: result
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/logs/toggle/:habitId
   * Toggle a habit completion for today
   */
  toggleHabit(req, res, next) {
    try {
      const result = DailyLogService.toggleHabit(req.user.id, req.params.habitId);
      res.json({
        message: 'Habit toggled successfully',
        ...result
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/logs/today
   */
  getTodayLogs(req, res, next) {
    try {
      const logs = DailyLogService.getTodayLogs(req.user.id);
      res.json({ logs });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/logs/heatmap
   */
  getHeatmap(req, res, next) {
    try {
      const data = DailyLogService.getHeatmapData(req.user.id);
      res.json({ heatmap: data });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/logs/moods
   */
  getMoods(req, res, next) {
    try {
      const days = parseInt(req.query.days) || 30;
      const moods = DailyLogService.getMoodHistory(req.user.id, days);
      res.json({ moods });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/logs/dashboard
   * Aggregated dashboard data
   */
  getDashboard(req, res, next) {
    try {
      const data = DailyLogService.getDashboardData(req.user.id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = DailyLogController;
