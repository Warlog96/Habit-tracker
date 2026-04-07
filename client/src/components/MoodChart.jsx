import { motion } from 'framer-motion';
import { MOODS } from './MoodSelector';

/**
 * MoodChart - a simple visual representation of mood trends
 * Displays the last 7 mood entries as a bar/dot chart
 */
export default function MoodChart({ moods = [] }) {
    // Take last 7 entries, reversed for chronological order
    const recent = [...moods].slice(0, 7).reverse();

    if (recent.length === 0) {
        return (
            <div className="text-center py-8 text-body">
                <div className="text-3xl mb-2">🌤️</div>
                <p className="text-sm">No mood data yet</p>
                <p className="text-xs text-muted mt-1">Start logging your mood daily</p>
            </div>
        );
    }

    // Mood rating is 1 (Great) to 5 (Struggling)
    // For the chart, invert: lower number = better = taller bar
    const getBarHeight = (rating) => {
        const inverted = 6 - rating; // 5=Great becomes tallest
        return (inverted / 5) * 100;
    };

    const getMoodColor = (rating) => {
        const colors = {
            1: '#10b981', // Great
            2: '#34d399', // Good
            3: '#fbbf24', // Neutral
            4: '#f97316', // Low
            5: '#ef4444', // Struggling
        };
        return colors[rating] || '#9ca3af';
    };

    const getMoodEmoji = (rating) => {
        return MOODS.find(m => m.value === rating)?.emoji || '😐';
    };

    return (
        <div className="space-y-3">
            <h3 className="text-heading text-sm font-semibold tracking-wide uppercase opacity-60">
                Mood Trends
            </h3>

            <div className="flex items-end justify-between gap-3 h-32 px-2">
                {recent.map((entry, i) => {
                    const height = getBarHeight(entry.mood_rating);
                    const date = new Date(entry.log_date);
                    const dayLabel = date.toLocaleDateString('en', { weekday: 'short' });

                    return (
                        <div key={i} className="flex flex-col items-center gap-1 flex-1">
                            {/* Emoji */}
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="text-sm"
                            >
                                {getMoodEmoji(entry.mood_rating)}
                            </motion.span>

                            {/* Bar */}
                            <div className="w-full flex justify-center flex-1">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    transition={{ delay: i * 0.05, duration: 0.4, ease: 'easeOut' }}
                                    className="w-5 sm:w-7 rounded-t-lg"
                                    style={{ backgroundColor: getMoodColor(entry.mood_rating) + '80' }}
                                />
                            </div>

                            {/* Day label */}
                            <span className="text-[10px] text-muted font-medium">
                                {dayLabel}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
