const { v4: uuidv4 } = require('uuid');
const DailyLogModel = require('../models/DailyLog');
const HabitModel = require('../models/Habit');

/**
 * DailyLog Service - handles daily check-in business logic
 */
const DailyLogService = {
  /**
   * Submit a daily check-in
   * Can include habit completions and/or mood rating
   */
  submitCheckIn(userId, habitCompletions, moodRating) {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    // Save mood if provided
    if (moodRating) {
      DailyLogModel.saveMood(uuidv4(), userId, moodRating, today);
    }

    // Save habit completions
    if (habitCompletions && Array.isArray(habitCompletions)) {
      for (const entry of habitCompletions) {
        // Verify habit belongs to user
        const habit = HabitModel.findById(entry.habitId);
        if (habit && habit.user_id === userId) {
          DailyLogModel.upsert(
            uuidv4(),
            userId,
            entry.habitId,
            entry.completed,
            null,
            today
          );
        }
      }
    }

    // Return today's complete log
    return this.getTodayLogs(userId);
  },

  /**
   * Toggle a single habit completion for today
   */
  toggleHabit(userId, habitId) {
    const today = new Date().toISOString().split('T')[0];
    
    // Verify habit belongs to user
    const habit = HabitModel.findById(habitId);
    if (!habit || habit.user_id !== userId) {
      const error = new Error('Habit not found');
      error.status = 404;
      throw error;
    }

    // Check current state
    const todayLogs = DailyLogModel.getTodayLogs(userId, today);
    const existingLog = todayLogs.find(l => l.habit_id === habitId);
    const newCompleted = existingLog ? !existingLog.completed : true;

    DailyLogModel.upsert(uuidv4(), userId, habitId, newCompleted, null, today);

    return { habitId, completed: newCompleted, date: today };
  },

  /**
   * Get today's logs
   */
  getTodayLogs(userId) {
    const today = new Date().toISOString().split('T')[0];
    return DailyLogModel.getTodayLogs(userId, today);
  },

  /**
   * Get heatmap data for the last 30 days
   */
  getHeatmapData(userId) {
    return DailyLogModel.getHeatmapData(userId, 30);
  },

  /**
   * Get mood history
   */
  getMoodHistory(userId, days = 30) {
    return DailyLogModel.getMoodHistory(userId, days);
  },

  /**
   * Get logs by date range
   */
  getLogsByDateRange(userId, startDate, endDate) {
    return DailyLogModel.getByDateRange(userId, startDate, endDate);
  },

  /**
   * Get dashboard summary data
   */
  getDashboardData(userId) {
    const today = new Date().toISOString().split('T')[0];
    const todayLogs = DailyLogModel.getTodayLogs(userId, today);
    const heatmap = DailyLogModel.getHeatmapData(userId, 30);
    const moods = DailyLogModel.getMoodHistory(userId, 30);
    const habits = HabitModel.findByUserId(userId);

    return {
      today: todayLogs,
      heatmap,
      moods,
      habits,
      todayMood: todayLogs.find(l => l.habit_id === null)?.mood_rating || null
    };
  }
};

module.exports = DailyLogService;
