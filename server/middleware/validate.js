const { body, validationResult } = require('express-validator');

/**
 * Process validation results and return errors if any
 */
function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation failed', 
      details: errors.array().map(e => e.msg) 
    });
  }
  next();
}

/**
 * Validation rules for user registration
 */
const validateSignup = [
  body('email')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('displayName')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 }).withMessage('Display name must be 1-50 characters'),
  handleValidation
];

/**
 * Validation rules for login
 */
const validateLogin = [
  body('email')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required'),
  handleValidation
];

/**
 * Validation rules for creating a habit
 */
const validateHabit = [
  body('habitName')
    .trim()
    .isLength({ min: 1, max: 50 }).withMessage('Habit name must be 1-50 characters'),
  body('icon')
    .optional()
    .trim(),
  body('color')
    .optional()
    .matches(/^#[0-9A-Fa-f]{6}$/).withMessage('Color must be a valid hex color'),
  handleValidation
];

/**
 * Validation rules for daily log
 */
const validateDailyLog = [
  body('habitId')
    .optional({ nullable: true })
    .isString().withMessage('Habit ID must be a string'),
  body('completed')
    .optional()
    .isBoolean().withMessage('Completed must be a boolean'),
  body('moodRating')
    .optional({ nullable: true })
    .isInt({ min: 1, max: 5 }).withMessage('Mood rating must be between 1 and 5'),
  handleValidation
];

module.exports = {
  validateSignup,
  validateLogin,
  validateHabit,
  validateDailyLog
};
