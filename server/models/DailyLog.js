const { db } = require('../config/database');

/**
 * DailyLog Model - handles all database operations for daily logs
 */
const DailyLogModel = {
  /**
   * Create or update a daily log entry
   * Uses INSERT OR REPLACE to handle upsert
   */
  upsert(id, userId, habitId, completed, moodRating, logDate) {
    // Check if a log already exists for this user/habit/date
    const existing = db.prepare(
      'SELECT id FROM daily_logs WHERE user_id = ? AND habit_id = ? AND log_date = ?'
    ).get(userId, habitId, logDate);

    if (existing) {
      const stmt = db.prepare(
        `UPDATE daily_logs SET completed = ?, mood_rating = ? WHERE id = ?`
      );
      return stmt.run(completed ? 1 : 0, moodRating, existing.id);
    } else {
      const stmt = db.prepare(
        `INSERT INTO daily_logs (id, user_id, habit_id, completed, mood_rating, log_date) 
         VALUES (?, ?, ?, ?, ?, ?)`
      );
      return stmt.run(id, userId, habitId, completed ? 1 : 0, moodRating, logDate);
    }
  },

  /**
   * Save mood for a specific date (without habit)
   */
  saveMood(id, userId, moodRating, logDate) {
    const existing = db.prepare(
      'SELECT id FROM daily_logs WHERE user_id = ? AND habit_id IS NULL AND log_date = ?'
    ).get(userId, logDate);

    if (existing) {
      const stmt = db.prepare(
        'UPDATE daily_logs SET mood_rating = ? WHERE id = ?'
      );
      return stmt.run(moodRating, existing.id);
    } else {
      const stmt = db.prepare(
        `INSERT INTO daily_logs (id, user_id, habit_id, completed, mood_rating, log_date) 
         VALUES (?, ?, NULL, 0, ?, ?)`
      );
      return stmt.run(id, userId, moodRating, logDate);
    }
  },

  /**
   * Get logs for a user within a date range
   */
  getByDateRange(userId, startDate, endDate) {
    const stmt = db.prepare(
      `SELECT dl.*, h.habit_name, h.icon, h.color 
       FROM daily_logs dl
       LEFT JOIN habits h ON dl.habit_id = h.id
       WHERE dl.user_id = ? AND dl.log_date BETWEEN ? AND ?
       ORDER BY dl.log_date DESC`
    );
    return stmt.all(userId, startDate, endDate);
  },

  /**
   * Get today's logs for a user
   */
  getTodayLogs(userId, today) {
    const stmt = db.prepare(
      `SELECT dl.*, h.habit_name, h.icon, h.color 
       FROM daily_logs dl
       LEFT JOIN habits h ON dl.habit_id = h.id
       WHERE dl.user_id = ? AND dl.log_date = ?`
    );
    return stmt.all(userId, today);
  },

  /**
   * Get habit completion history for streak calculation
   */
  getHabitHistory(habitId, limit = 60) {
    const stmt = db.prepare(
      `SELECT log_date, completed FROM daily_logs 
       WHERE habit_id = ? AND completed = 1
       ORDER BY log_date DESC LIMIT ?`
    );
    return stmt.all(habitId, limit);
  },

  /**
   * Get mood history for a user
   */
  getMoodHistory(userId, days = 30) {
    const stmt = db.prepare(
      `SELECT log_date, mood_rating FROM daily_logs 
       WHERE user_id = ? AND mood_rating IS NOT NULL AND habit_id IS NULL
       ORDER BY log_date DESC LIMIT ?`
    );
    return stmt.all(userId, days);
  },

  /**
   * Get heatmap data - daily completion counts for last N days
   */
  getHeatmapData(userId, days = 30) {
    const stmt = db.prepare(
      `SELECT log_date, 
              COUNT(CASE WHEN completed = 1 THEN 1 END) as completed_count,
              COUNT(CASE WHEN habit_id IS NOT NULL THEN 1 END) as total_habits
       FROM daily_logs 
       WHERE user_id = ? AND log_date >= date('now', ?)
       GROUP BY log_date
       ORDER BY log_date ASC`
    );
    return stmt.all(userId, `-${days} days`);
  },

  /**
   * Get all logs for a specific date
   */
  getByDate(userId, logDate) {
    const stmt = db.prepare(
      `SELECT dl.*, h.habit_name, h.icon, h.color 
       FROM daily_logs dl
       LEFT JOIN habits h ON dl.habit_id = h.id
       WHERE dl.user_id = ? AND dl.log_date = ?`
    );
    return stmt.all(userId, logDate);
  }
};

module.exports = DailyLogModel;
