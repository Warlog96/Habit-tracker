const { db } = require('../config/database');

/**
 * Habit Model - handles all database operations for habits
 */
const HabitModel = {
  /**
   * Create a new habit
   */
  create(id, userId, habitName, icon = '✦', color = '#6366f1') {
    const stmt = db.prepare(
      'INSERT INTO habits (id, user_id, habit_name, icon, color) VALUES (?, ?, ?, ?, ?)'
    );
    return stmt.run(id, userId, habitName, icon, color);
  },

  /**
   * Get all habits for a user
   */
  findByUserId(userId) {
    const stmt = db.prepare(
      'SELECT * FROM habits WHERE user_id = ? ORDER BY created_at ASC'
    );
    return stmt.all(userId);
  },

  /**
   * Find a single habit by ID
   */
  findById(id) {
    const stmt = db.prepare('SELECT * FROM habits WHERE id = ?');
    return stmt.get(id);
  },

  /**
   * Count habits for a user
   */
  countByUserId(userId) {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM habits WHERE user_id = ?');
    return stmt.get(userId).count;
  },

  /**
   * Update a habit
   */
  update(id, fields) {
    const updates = [];
    const values = [];

    if (fields.habitName !== undefined) {
      updates.push('habit_name = ?');
      values.push(fields.habitName);
    }
    if (fields.icon !== undefined) {
      updates.push('icon = ?');
      values.push(fields.icon);
    }
    if (fields.color !== undefined) {
      updates.push('color = ?');
      values.push(fields.color);
    }
    if (fields.currentStreak !== undefined) {
      updates.push('current_streak = ?');
      values.push(fields.currentStreak);
    }
    if (fields.longestStreak !== undefined) {
      updates.push('longest_streak = ?');
      values.push(fields.longestStreak);
    }

    if (updates.length === 0) return null;

    values.push(id);
    const stmt = db.prepare(`UPDATE habits SET ${updates.join(', ')} WHERE id = ?`);
    return stmt.run(...values);
  },

  /**
   * Delete a habit and its associated logs
   */
  delete(id) {
    const deleteLogStmt = db.prepare('DELETE FROM daily_logs WHERE habit_id = ?');
    const deleteHabitStmt = db.prepare('DELETE FROM habits WHERE id = ?');
    
    const transaction = db.transaction(() => {
      deleteLogStmt.run(id);
      deleteHabitStmt.run(id);
    });
    
    return transaction();
  }
};

module.exports = HabitModel;
