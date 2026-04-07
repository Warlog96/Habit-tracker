import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Palette } from 'lucide-react';

const ICONS = ['✦', '🏃', '📚', '💧', '🧘', '✍️', '💪', '🎯', '🌱', '💤', '🍎', '🎵'];
const COLORS = [
    '#6366f1', '#8b5cf6', '#a855f7', '#ec4899',
    '#f43f5e', '#f97316', '#eab308', '#22c55e',
    '#14b8a6', '#06b6d4', '#3b82f6', '#6b7280'
];

/**
 * HabitManager - Create, edit, and delete habits
 */
export default function HabitManager({ habits, onAdd, onUpdate, onDelete }) {
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('✦');
    const [color, setColor] = useState('#6366f1');

    const canAdd = true;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        if (editingId) {
            onUpdate(editingId, name.trim(), icon, color);
            setEditingId(null);
        } else {
            onAdd(name.trim(), icon, color);
        }
        resetForm();
    };

    const startEdit = (habit) => {
        setEditingId(habit.id);
        setName(habit.habit_name);
        setIcon(habit.icon || '✦');
        setColor(habit.color || '#6366f1');
        setIsAdding(true);
    };

    const resetForm = () => {
        setName('');
        setIcon('✦');
        setColor('#6366f1');
        setIsAdding(false);
        setEditingId(null);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-heading text-sm font-semibold tracking-wide uppercase opacity-60">
                    Your Habits ({habits.length})
                </h3>
                {canAdd && !isAdding && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full 
                       bg-zen-500 text-white text-sm font-medium
                       hover:bg-zen-600 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add Habit
                    </motion.button>
                )}
            </div>

            {/* Existing habits */}
            <AnimatePresence mode="popLayout">
                {habits.map((habit) => (
                    <motion.div
                        key={habit.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="bg-card border border-subtle rounded-2xl p-4 shadow-card
                       flex items-center justify-between group"
                    >
                        <div className="flex items-center gap-3">
                            <span
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                                style={{ backgroundColor: habit.color + '20' }}
                            >
                                {habit.icon || '✦'}
                            </span>
                            <div>
                                <div className="font-semibold text-heading">{habit.habit_name}</div>
                                <div className="text-xs text-body">
                                    {habit.current_streak}d streak · Best: {habit.longest_streak}d
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => startEdit(habit)}
                                className="p-2 rounded-lg hover:bg-[var(--border)] transition-colors text-body"
                            >
                                <Palette className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => onDelete(habit.id)}
                                className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 
                           text-red-400 hover:text-red-500 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* Add/Edit form */}
            <AnimatePresence>
                {isAdding && (
                    <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleSubmit}
                        className="bg-card border border-subtle rounded-2xl p-5 shadow-card-md space-y-4 overflow-hidden"
                    >
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-heading">
                                {editingId ? 'Edit Habit' : 'New Habit'}
                            </h4>
                            <button type="button" onClick={resetForm} className="p-1.5 rounded-lg hover:bg-[var(--border)] text-body">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Name input */}
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Morning meditation"
                            maxLength={50}
                            autoFocus
                            className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-subtle
                         text-heading placeholder:text-muted focus:outline-none
                         focus:ring-2 focus:ring-zen-400/50 transition-all"
                        />

                        {/* Icon picker */}
                        <div>
                            <label className="text-xs font-medium text-body mb-2 block">Icon</label>
                            <div className="flex flex-wrap gap-2">
                                {ICONS.map((ic) => (
                                    <button
                                        key={ic}
                                        type="button"
                                        onClick={() => setIcon(ic)}
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg
                      transition-all ${icon === ic
                                                ? 'ring-2 ring-zen-400 bg-zen-100 dark:bg-zen-900/30 scale-110'
                                                : 'hover:bg-[var(--border)]'
                                            }`}
                                    >
                                        {ic}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color picker */}
                        <div>
                            <label className="text-xs font-medium text-body mb-2 block">Color</label>
                            <div className="flex flex-wrap gap-2">
                                {COLORS.map((c) => (
                                    <button
                                        key={c}
                                        type="button"
                                        onClick={() => setColor(c)}
                                        className={`w-8 h-8 rounded-full transition-all 
                      ${color === c ? 'ring-2 ring-offset-2 ring-zen-400 scale-110' : 'hover:scale-110'}
                      dark:ring-offset-[var(--card-bg)]`}
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Submit */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={!name.trim()}
                            className="w-full py-3 rounded-xl bg-zen-500 text-white font-semibold
                         hover:bg-zen-600 disabled:opacity-40 disabled:cursor-not-allowed
                         transition-all"
                        >
                            {editingId ? 'Save Changes' : 'Create Habit'}
                        </motion.button>
                    </motion.form>
                )}
            </AnimatePresence>

            {/* Empty state */}
            {habits.length === 0 && !isAdding && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-body"
                >
                    <div className="text-4xl mb-3">✦</div>
                    <p className="font-medium text-heading mb-1">No habits yet</p>
                    <p className="text-sm">Add some habits to start tracking</p>
                </motion.div>
            )}
        </div>
    );
}
