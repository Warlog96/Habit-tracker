import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Flame, Trophy } from 'lucide-react';

/**
 * HabitCard - displays a single habit with streak info and toggle
 * Used in both the dashboard and daily check-in
 */
export default function HabitCard({ habit, isCompleted, onToggle, showStreak = true }) {
    const streakFire = habit.current_streak >= 7;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            whileHover={{ scale: 1.01 }}
            className={`
        bg-card border rounded-2xl p-5 transition-all duration-300 cursor-pointer
        ${isCompleted
                    ? 'border-zen-400/40 shadow-[0_0_20px_rgba(139,120,255,0.08)]'
                    : 'border-subtle shadow-card hover:shadow-card-md'
                }
      `}
            onClick={onToggle}
        >
            <div className="flex items-center gap-4">
                {/* Toggle icon */}
                <motion.div
                    whileTap={{ scale: 0.85 }}
                    className="flex-shrink-0"
                >
                    {isCompleted ? (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                        >
                            <CheckCircle2
                                className="w-7 h-7 text-zen-500"
                                strokeWidth={2.5}
                            />
                        </motion.div>
                    ) : (
                        <Circle
                            className="w-7 h-7 text-[var(--text-muted)]"
                            strokeWidth={1.5}
                        />
                    )}
                </motion.div>

                {/* Habit info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <span className="text-lg">{habit.icon || '✦'}</span>
                        <span className={`
              font-semibold text-heading transition-all duration-300
              ${isCompleted ? 'line-through opacity-50' : ''}
            `}>
                            {habit.habit_name}
                        </span>
                    </div>

                    {showStreak && (
                        <div className="flex items-center gap-3 mt-1.5">
                            {/* Current streak */}
                            <div className="flex items-center gap-1 text-xs text-body">
                                <Flame className={`w-3.5 h-3.5 ${streakFire ? 'text-orange-400' : 'text-[var(--text-muted)]'}`} />
                                <span>{habit.current_streak}d streak</span>
                            </div>

                            {/* Best streak */}
                            {habit.longest_streak > 0 && (
                                <div className="flex items-center gap-1 text-xs text-muted">
                                    <Trophy className="w-3.5 h-3.5" />
                                    <span>Best: {habit.longest_streak}d</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Streak badge */}
                {showStreak && habit.current_streak > 0 && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`
              flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-bold
              ${streakFire
                                ? 'bg-gradient-to-r from-orange-400 to-rose-400 text-white'
                                : 'bg-zen-100 text-zen-700 dark:bg-zen-900/30 dark:text-zen-400'
                            }
            `}
                    >
                        {habit.current_streak}🔥
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
