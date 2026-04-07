const { db } = require('../config/database');

/**
 * User Model - handles all database operations for users
 */
const UserModel = {
  /**
   * Create a new user
   */
  create(id, email, passwordHash, displayName = '') {
    const stmt = db.prepare(
      'INSERT INTO users (id, email, password_hash, display_name) VALUES (?, ?, ?, ?)'
    );
    return stmt.run(id, email, passwordHash, displayName);
  },

  /**
   * Find user by email
   */
  findByEmail(email) {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
  },

  /**
   * Find user by ID
   */
  findById(id) {
    const stmt = db.prepare('SELECT id, email, display_name, created_at FROM users WHERE id = ?');
    return stmt.get(id);
  },

  /**
   * Update user profile
   */
  update(id, fields) {
    const updates = [];
    const values = [];
    
    if (fields.displayName !== undefined) {
      updates.push('display_name = ?');
      values.push(fields.displayName);
    }
    if (fields.email !== undefined) {
      updates.push('email = ?');
      values.push(fields.email);
    }
    
    if (updates.length === 0) return null;
    
    values.push(id);
    const stmt = db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`);
    return stmt.run(...values);
  }
};

module.exports = UserModel;
