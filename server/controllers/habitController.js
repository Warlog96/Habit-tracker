const HabitService = require('../services/habitService');

/**
 * Habit Controller - handles HTTP request/response for habit endpoints
 */
const HabitController = {
  /**
   * POST /api/habits
   */
  create(req, res, next) {
    try {
      const { habitName, icon, color } = req.body;
      const habit = HabitService.create(req.user.id, habitName, icon, color);
      
      res.status(201).json({
        message: 'Habit created successfully',
        habit
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/habits
   */
  getAll(req, res, next) {
    try {
      const habits = HabitService.getUserHabits(req.user.id);
      res.json({ habits });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/habits/:id
   */
  update(req, res, next) {
    try {
      const { habitName, icon, color } = req.body;
      const habit = HabitService.update(req.params.id, req.user.id, {
        habitName, icon, color
      });
      
      res.json({
        message: 'Habit updated successfully',
        habit
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * DELETE /api/habits/:id
   */
  delete(req, res, next) {
    try {
      const result = HabitService.delete(req.params.id, req.user.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = HabitController;
