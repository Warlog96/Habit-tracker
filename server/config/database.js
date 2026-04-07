const Database = require('better-sqlite3');
const path = require('path');

// Initialize SQLite database
const dbPath = path.join(__dirname, '..', 'zenith.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

/**
 * Initialize all database tables
 */
function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      display_name TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS habits (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      habit_name TEXT NOT NULL,
      icon TEXT DEFAULT '✦',
      color TEXT DEFAULT '#6366f1',
      current_streak INTEGER DEFAULT 0,
      longest_streak INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS daily_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      habit_id TEXT,
      completed INTEGER DEFAULT 0,
      mood_rating INTEGER CHECK(mood_rating >= 1 AND mood_rating <= 5),
      log_date DATE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE,
      UNIQUE(user_id, habit_id, log_date)
    );

    CREATE INDEX IF NOT EXISTS idx_habits_user ON habits(user_id);
    CREATE INDEX IF NOT EXISTS idx_logs_user ON daily_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_logs_habit ON daily_logs(habit_id);
    CREATE INDEX IF NOT EXISTS idx_logs_date ON daily_logs(log_date);
    CREATE INDEX IF NOT EXISTS idx_logs_user_date ON daily_logs(user_id, log_date);
  `);

  console.log('✓ Database tables initialized');
}

module.exports = { db, initializeDatabase };
