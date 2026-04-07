import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MOODS = [
    { value: 1, emoji: '😄', label: 'Great', color: 'bg-emerald-400' },
    { value: 2, emoji: '🙂', label: 'Good', color: 'bg-green-400' },
    { value: 3, emoji: '😐', label: 'Neutral', color: 'bg-amber-400' },
    { value: 4, emoji: '😔', label: 'Low', color: 'bg-orange-400' },
    { value: 5, emoji: '😣', label: 'Struggling', color: 'bg-red-400' },
];

/**
 * MoodSelector - allows users to select their daily mood (1-5 scale)
 * Renders as a row of emoji buttons with labels
 */
export default function MoodSelector({ selected, onSelect }) {
    const [hoveredMood, setHoveredMood] = useState(null);

    return (
        <div className="space-y-3">
            <h3 className="text-heading text-sm font-semibold tracking-wide uppercase opacity-60">
                How are you feeling?
            </h3>

            <div className="flex items-center justify-between gap-2">
                {MOODS.map((mood) => {
                    const isSelected = selected === mood.value;
                    const isHovered = hoveredMood === mood.value;

                    return (
                        <motion.button
                            key={mood.value}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onMouseEnter={() => setHoveredMood(mood.value)}
                            onMouseLeave={() => setHoveredMood(null)}
                            onClick={() => onSelect(mood.value)}
                            className={`
                relative flex flex-col items-center gap-1.5 p-3 rounded-2xl
                transition-all duration-300 flex-1 min-w-0
                ${isSelected
                                    ? 'bg-zen-100 dark:bg-zen-900/30 ring-2 ring-zen-400 shadow-card-md'
                                    : 'hover:bg-[var(--border)]/50'
                                }
              `}
                        >
                            <motion.span
                                className="text-2xl sm:text-3xl"
                                animate={{
                                    scale: isSelected ? 1.2 : 1,
                                    y: isSelected ? -2 : 0
                                }}
                                transition={{ type: 'spring', stiffness: 400 }}
                            >
                                {mood.emoji}
                            </motion.span>

                            <AnimatePresence>
                                {(isSelected || isHovered) && (
                                    <motion.span
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 5 }}
                                        className="text-[10px] sm:text-xs font-medium text-heading"
                                    >
                                        {mood.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>

                            {isSelected && (
                                <motion.div
                                    layoutId="mood-indicator"
                                    className={`absolute -bottom-1 w-1.5 h-1.5 rounded-full ${mood.color}`}
                                />
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}

export { MOODS };
