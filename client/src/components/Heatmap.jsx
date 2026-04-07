import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';

/**
 * Heatmap - 30-day activity visualization similar to GitHub contributions
 * Each square represents a day, colored by completion level
 */
export default function Heatmap({ data = [], habits = [] }) {
    const totalHabits = habits.length || 1;

    // Generate 30 days grid
    const days = useMemo(() => {
        const result = [];
        const today = new Date();

        for (let i = 29; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            const dayData = data.find(d => d.log_date === dateStr);
            const completedCount = dayData?.completed_count || 0;
            const ratio = completedCount / totalHabits;

            // Determine intensity level (0-4)
            let level = 0;
            if (completedCount > 0) {
                if (ratio >= 1) level = 4;
                else if (ratio >= 0.66) level = 3;
                else if (ratio >= 0.33) level = 2;
                else level = 1;
            }

            result.push({
                date: dateStr,
                day: date.getDate(),
                weekday: date.toLocaleDateString('en', { weekday: 'short' }),
                level,
                completedCount,
                totalHabits: dayData?.total_habits || 0
            });
        }
        return result;
    }, [data, totalHabits]);

    const levelColors = [
        'bg-[var(--border)]',
        'bg-zen-300/50 dark:bg-zen-800/60',
        'bg-zen-400/70 dark:bg-zen-700/70',
        'bg-zen-500 dark:bg-zen-600',
        'bg-zen-600 dark:bg-zen-500'
    ];

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-heading text-sm font-semibold tracking-wide uppercase opacity-60">
                    30-Day Activity
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-body">
                    <span className="opacity-60">Less</span>
                    {levelColors.map((color, i) => (
                        <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
                    ))}
                    <span className="opacity-60">More</span>
                </div>
            </div>

            <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5">
                <AnimatePresence>
                    {days.map((day, i) => (
                        <motion.div
                            key={day.date}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.015, duration: 0.25 }}
                            className="group relative"
                        >
                            <div
                                className={`
                  w-full aspect-square rounded-md ${levelColors[day.level]}
                  transition-all duration-200 cursor-pointer
                  hover:scale-110 hover:ring-2 hover:ring-zen-400/50
                `}
                            />
                            {/* Tooltip */}
                            <div className="
                absolute bottom-full left-1/2 -translate-x-1/2 mb-2
                bg-card border border-subtle rounded-lg px-3 py-1.5
                shadow-card-lg text-xs whitespace-nowrap
                opacity-0 group-hover:opacity-100 pointer-events-none
                transition-opacity duration-150 z-10 text-heading
              ">
                                <div className="font-medium">{day.weekday}, {day.date}</div>
                                <div className="text-body">
                                    {day.completedCount} / {totalHabits} completed
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
