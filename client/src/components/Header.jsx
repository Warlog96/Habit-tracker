import { motion } from 'framer-motion';
import { Sun, Moon, LogOut, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

/**
 * Header - app navigation bar with logo, theme toggle, and logout
 */
export default function Header() {
    const { isDark, toggleTheme } = useTheme();
    const { user, logout } = useAuth();

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-subtle transition-theme"
        >
            <div className="max-w-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-zen-500 to-zen-700 
                          flex items-center justify-center shadow-lg shadow-zen-500/20">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xl font-bold text-heading tracking-tight">
                        Zenith
                    </span>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-2">
                    {user && (
                        <span className="text-xs text-body hidden sm:block mr-2">
                            {user.email}
                        </span>
                    )}

                    {/* Theme toggle */}
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9, rotate: 180 }}
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl hover:bg-[var(--border)] transition-colors text-body"
                        aria-label="Toggle theme"
                    >
                        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </motion.button>

                    {/* Logout */}
                    {user && (
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={logout}
                            className="p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 
                         text-body hover:text-red-500 transition-colors"
                            aria-label="Logout"
                        >
                            <LogOut className="w-5 h-5" />
                        </motion.button>
                    )}
                </div>
            </div>
        </motion.header>
    );
}
