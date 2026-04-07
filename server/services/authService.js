const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const UserModel = require('../models/User');

/**
 * Auth Service - handles authentication business logic
 */
const AuthService = {
  /**
   * Register a new user
   */
  async register(email, password, displayName = '') {
    // Check if user already exists
    const existing = UserModel.findByEmail(email);
    if (existing) {
      const error = new Error('An account with this email already exists');
      error.status = 409;
      throw error;
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user
    const id = uuidv4();
    UserModel.create(id, email, passwordHash, displayName);

    // Generate token
    const token = this.generateToken(id, email);
    const user = UserModel.findById(id);

    return { user, token };
  },

  /**
   * Login user
   */
  async login(email, password) {
    // Find user
    const user = UserModel.findByEmail(email);
    if (!user) {
      const error = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      const error = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }

    // Generate token
    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        display_name: user.display_name,
        created_at: user.created_at
      },
      token
    };
  },

  /**
   * Get user profile
   */
  getProfile(userId) {
    const user = UserModel.findById(userId);
    if (!user) {
      const error = new Error('User not found');
      error.status = 404;
      throw error;
    }
    return user;
  },

  /**
   * Generate JWT token
   */
  generateToken(id, email) {
    return jwt.sign(
      { id, email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  }
};

module.exports = AuthService;
