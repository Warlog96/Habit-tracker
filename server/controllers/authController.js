const AuthService = require('../services/authService');

/**
 * Auth Controller - handles HTTP request/response for auth endpoints
 */
const AuthController = {
  /**
   * POST /api/auth/signup
   */
  async signup(req, res, next) {
    try {
      const { email, password, displayName } = req.body;
      const result = await AuthService.register(email, password, displayName);
      
      res.status(201).json({
        message: 'Account created successfully',
        user: result.user,
        token: result.token
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/auth/login
   */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);
      
      res.json({
        message: 'Login successful',
        user: result.user,
        token: result.token
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/auth/me
   */
  getProfile(req, res, next) {
    try {
      const user = AuthService.getProfile(req.user.id);
      res.json({ user });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = AuthController;
