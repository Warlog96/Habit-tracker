const { v4: uuidv4 } = require('uuid');
const HabitModel = require('../models/Habit');
const DailyLogModel = require('../models/DailyLog');

/**
 * Habit Service - handles habit business logic including streaks
 */
const HabitService = {
  /**
   * Create a new habit
   */
  create(userId, habitName, icon, color) {
    const id = uuidv4();
    HabitModel.create(id, userId, habitName, icon, color);
    return HabitModel.findById(id);
  },

  /**
   * Get all habits for a user with updated streaks
   */
  getUserHabits(userId) {
    const habits = HabitModel.findByUserId(userId);
    
    // Recalculate streaks for each habit
    return habits.map(habit => {
      const streaks = this.calculateStreak(habit.id);
      
      // Update in DB if changed
      if (streaks.currentStreak !== habit.current_streak || 
          streaks.longestStreak !== habit.longest_streak) {
        HabitModel.update(habit.id, {
          currentStreak: streaks.currentStreak,
          longestStreak: streaks.longestStreak
        });
      }

      return {
        ...habit,
        current_streak: streaks.currentStreak,
        longest_streak: streaks.longestStreak
      };
    });
  },

  /**
   * Update a habit
   */
  update(habitId, userId, fields) {
    const habit = HabitModel.findById(habitId);
    if (!habit) {
      const error = new Error('Habit not found');
      error.status = 404;
      throw error;
    }
    if (habit.user_id !== userId) {
      const error = new Error('Unauthorized');
      error.status = 403;
      throw error;
    }

    HabitModel.update(habitId, fields);
    return HabitModel.findById(habitId);
  },

  /**
   * Delete a habit
   */
  delete(habitId, userId) {
    const habit = HabitModel.findById(habitId);
    if (!habit) {
      const error = new Error('Habit not found');
      error.status = 404;
      throw error;
    }
    if (habit.user_id !== userId) {
      const error = new Error('Unauthorized');
      error.status = 403;
      throw error;
    }

    HabitModel.delete(habitId);
    return { message: 'Habit deleted successfully' };
  },

  /**
   * Calculate current and longest streak for a habit
   * 
   * Streak logic:
   * - A streak continues if the habit was completed on consecutive days
   * - If missed for more than 1 day, streak resets
   * - Both current streak and longest streak are tracked
   */
  calculateStreak(habitId) {
    const history = DailyLogModel.getHabitHistory(habitId, 365);
    
    if (history.length === 0) {
      return { currentStreak: 0, longestStreak: 0 };
    }

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    // Get today's date string
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Sort by date descending (most recent first) 
    const sortedDates = history
      .map(h => h.log_date)
      .sort((a, b) => new Date(b) - new Date(a));

    // Check if the most recent completion is today or yesterday
    const mostRecent = new Date(sortedDates[0]);
    mostRecent.setHours(0, 0, 0, 0);
    
    const diffFromToday = Math.floor((today - mostRecent) / (1000 * 60 * 60 * 24));
    
    // Current streak only counts if last completion was today or yesterday
    const isCurrentStreakActive = diffFromToday <= 1;

    // Calculate consecutive days
    for (let i = 0; i < sortedDates.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const current = new Date(sortedDates[i]);
        const previous = new Date(sortedDates[i - 1]);
        current.setHours(0, 0, 0, 0);
        previous.setHours(0, 0, 0, 0);
        
        const diff = Math.floor((previous - current) / (1000 * 60 * 60 * 24));
        
        if (diff === 1) {
          // Consecutive day
          tempStreak++;
        } else {
          // Streak broken
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      }
    }
    
    longestStreak = Math.max(longestStreak, tempStreak);

    // Current streak: recalculate from the most recent date backwards
    if (isCurrentStreakActive) {
      currentStreak = 1;
      for (let i = 1; i < sortedDates.length; i++) {
        const current = new Date(sortedDates[i]);
        const previous = new Date(sortedDates[i - 1]);
        current.setHours(0, 0, 0, 0);
        previous.setHours(0, 0, 0, 0);
        
        const diff = Math.floor((previous - current) / (1000 * 60 * 60 * 24));
        if (diff === 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    return { currentStreak, longestStreak };
  }
};

module.exports = HabitService;
