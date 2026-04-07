import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { habitsAPI, logsAPI } from '../services/api';
import Header from '../components/Header';
import HabitCard from '../components/HabitCard';
import HabitManager from '../components/HabitManager';
import MoodSelector from '../components/MoodSelector';
import MoodChart from '../components/MoodChart';
import Heatmap from '../components/Heatmap';
import { DashboardSkeleton } from '../components/Skeletons';
import { LayoutDashboard, ListChecks, Settings2 } from 'lucide-react';

const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'checkin', label: 'Check-in', icon: ListChecks },
    { id: 'habits', label: 'Habits', icon: Settings2 },
];

/**
 * DashboardPage - main app screen with 3 tab views:
 * 1. Dashboard: heatmap, streaks, mood trends
 * 2. Check-in: daily habit toggle + mood selector
 * 3. Habits: habit management (CRUD)
 */
export default function DashboardPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [habits, setHabits] = useState([]);
    const [todayLogs, setTodayLogs] = useState([]);
    const [heatmapData, setHeatmapData] = useState([]);
    const [moodData, setMoodData] = useState([]);
    const [todayMood, setTodayMood] = useState(null);
    const [loading, setLoading] = useState(true);
    const [savingMood, setSavingMood] = useState(false);

    // Fetch all data on mount
    const fetchData = useCallback(async () => {
        try {
            const [habitsRes, dashRes] = await Promise.all([
                habitsAPI.getAll(),
                logsAPI.getDashboard()
            ]);

            setHabits(habitsRes.habits);
            setTodayLogs(dashRes.today);
            setHeatmapData(dashRes.heatmap);
            setMoodData(dashRes.moods);
            setTodayMood(dashRes.todayMood);
        } catch (err) {
            console.error('Failed to fetch data:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    // Toggle habit completion
    const handleToggleHabit = async (habitId) => {
        try {
            await logsAPI.toggleHabit(habitId);
            // Refresh data
            const [habitsRes, dashRes] = await Promise.all([
                habitsAPI.getAll(),
                logsAPI.getDashboard()
            ]);
            setHabits(habitsRes.habits);
            setTodayLogs(dashRes.today);
            setHeatmapData(dashRes.heatmap);
        } catch (err) {
            console.error('Failed to toggle habit:', err);
        }
    };

    // Save mood
    const handleMoodSelect = async (rating) => {
        setSavingMood(true);
        setTodayMood(rating);
        try {
            await logsAPI.submitCheckIn(null, rating);
            const moodsRes = await logsAPI.getMoods();
            setMoodData(moodsRes.moods);
        } catch (err) {
            console.error('Failed to save mood:', err);
        } finally {
            setSavingMood(false);
        }
    };

    // Habit CRUD
    const handleAddHabit = async (name, icon, color) => {
        try {
            await habitsAPI.create(name, icon, color);
            const res = await habitsAPI.getAll();
            setHabits(res.habits);
        } catch (err) {
            console.error('Failed to add habit:', err);
        }
    };

    const handleUpdateHabit = async (id, name, icon, color) => {
        try {
            await habitsAPI.update(id, name, icon, color);
            const res = await habitsAPI.getAll();
            setHabits(res.habits);
        } catch (err) {
            console.error('Failed to update habit:', err);
        }
    };

    const handleDeleteHabit = async (id) => {
        try {
            await habitsAPI.delete(id);
            const res = await habitsAPI.getAll();
            setHabits(res.habits);
        } catch (err) {
            console.error('Failed to delete habit:', err);
        }
    };

    // Check if a habit is completed today
    const isCompleted = (habitId) => {
        return todayLogs.some(l => l.habit_id === habitId && l.completed);
    };

    // Count completed today
    const completedToday = habits.filter(h => isCompleted(h.id)).length;

    // Greeting based on time
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const displayName = user?.display_name || user?.email?.split('@')[0] || 'there';

    return (
        <div className="min-h-screen bg-app transition-theme">
            <Header />

            <main className="max-w-2xl mx-auto px-4 sm:px-6 pb-28 pt-6">
                {/* Greeting */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-2xl sm:text-3xl font-bold text-heading tracking-tight">
                        {getGreeting()}, {displayName}
                    </h1>
                    <p className="text-body mt-1">
                        {new Date().toLocaleDateString('en-US', {
                            weekday: 'long', month: 'long', day: 'numeric'
                        })}
                    </p>
                </motion.div>

                {loading ? (
                    <DashboardSkeleton />
                ) : (
                    <AnimatePresence mode="wait">
                        {/* Dashboard Tab */}
                        {activeTab === 'dashboard' && (
                            <motion.div
                                key="dashboard"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.2 }}
                                className="space-y-8"
                            >
                                {/* Quick stats */}
                                <div className="grid grid-cols-3 gap-3">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-card border border-subtle rounded-2xl p-4 shadow-card text-center"
                                    >
                                        <div className="text-2xl font-bold text-heading">{completedToday}</div>
                                        <div className="text-xs text-body mt-0.5">Done today</div>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-card border border-subtle rounded-2xl p-4 shadow-card text-center"
                                    >
                                        <div className="text-2xl font-bold text-heading">
                                            {Math.max(...habits.map(h => h.current_streak), 0)}
                                        </div>
                                        <div className="text-xs text-body mt-0.5">Best streak</div>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-card border border-subtle rounded-2xl p-4 shadow-card text-center"
                                    >
                                        <div className="text-2xl font-bold text-heading">{habits.length}</div>
                                        <div className="text-xs text-body mt-0.5">Habits</div>
                                    </motion.div>
                                </div>

                                {/* Habit streaks */}
                                {habits.length > 0 && (
                                    <div className="space-y-3">
                                        <h3 className="text-heading text-sm font-semibold tracking-wide uppercase opacity-60">
                                            Current Streaks
                                        </h3>
                                        {habits.map(habit => (
                                            <HabitCard
                                                key={habit.id}
                                                habit={habit}
                                                isCompleted={isCompleted(habit.id)}
                                                onToggle={() => handleToggleHabit(habit.id)}
                                            />
                                        ))}
                                    </div>
                                )}

                                {/* Heatmap */}
                                <div className="bg-card border border-subtle rounded-2xl p-5 shadow-card">
                                    <Heatmap data={heatmapData} habits={habits} />
                                </div>

                                {/* Mood chart */}
                                <div className="bg-card border border-subtle rounded-2xl p-5 shadow-card">
                                    <MoodChart moods={moodData} />
                                </div>
                            </motion.div>
                        )}

                        {/* Check-in Tab */}
                        {activeTab === 'checkin' && (
                            <motion.div
                                key="checkin"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.2 }}
                                className="space-y-8"
                            >
                                {/* Daily check-in card */}
                                <div className="bg-card border border-subtle rounded-2xl p-6 shadow-card-md">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zen-400 to-zen-600 
                                    flex items-center justify-center">
                                            <ListChecks className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <h2 className="font-bold text-heading text-lg">Daily Check-In</h2>
                                            <p className="text-xs text-body">
                                                {completedToday}/{habits.length} habits completed
                                            </p>
                                        </div>
                                    </div>

                                    {/* Habits toggle */}
                                    {habits.length > 0 ? (
                                        <div className="space-y-3 mb-8">
                                            {habits.map(habit => (
                                                <HabitCard
                                                    key={habit.id}
                                                    habit={habit}
                                                    isCompleted={isCompleted(habit.id)}
                                                    onToggle={() => handleToggleHabit(habit.id)}
                                                    showStreak={false}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-body mb-6">
                                            <p className="text-sm">No habits yet. Go to the Habits tab to create some!</p>
                                        </div>
                                    )}

                                    {/* Mood selector */}
                                    <div className="pt-6 border-t border-subtle">
                                        <MoodSelector
                                            selected={todayMood}
                                            onSelect={handleMoodSelect}
                                        />
                                        {savingMood && (
                                            <motion.p
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-xs text-zen-500 mt-2 text-center"
                                            >
                                                Saving...
                                            </motion.p>
                                        )}
                                    </div>
                                </div>

                                {/* Completion celebration */}
                                <AnimatePresence>
                                    {completedToday === habits.length && habits.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="text-center py-8 bg-gradient-to-br from-zen-50 to-zen-100 
                                 dark:from-zen-900/20 dark:to-zen-800/20 
                                 rounded-2xl border border-zen-200 dark:border-zen-800"
                                        >
                                            <motion.div
                                                animate={{ scale: [1, 1.2, 1] }}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                                className="text-5xl mb-3"
                                            >
                                                🎉
                                            </motion.div>
                                            <h3 className="text-lg font-bold text-heading">All habits completed!</h3>
                                            <p className="text-sm text-body mt-1">You're doing amazing. Keep it up!</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}

                        {/* Habits Management Tab */}
                        {activeTab === 'habits' && (
                            <motion.div
                                key="habits"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <HabitManager
                                    habits={habits}
                                    onAdd={handleAddHabit}
                                    onUpdate={handleUpdateHabit}
                                    onDelete={handleDeleteHabit}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}
            </main>

            {/* Bottom navigation */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-xl 
                      border-t border-subtle transition-theme safe-area-bottom">
                <div className="max-w-2xl mx-auto px-4 flex items-center justify-around h-16">
                    {TABS.map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;

                        return (
                            <motion.button
                                key={tab.id}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl
                  transition-colors ${isActive ? 'text-zen-500' : 'text-body hover:text-heading'}`}
                            >
                                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 1.5} />
                                <span className="text-[10px] font-medium">{tab.label}</span>

                                {isActive && (
                                    <motion.div
                                        layoutId="tab-indicator"
                                        className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 
                               bg-zen-500 rounded-full"
                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
