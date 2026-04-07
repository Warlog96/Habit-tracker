import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sparkles, Eye, EyeOff, Sun, Moon } from 'lucide-react';

/**
 * SignupPage - create a new account
 */
export default function SignupPage() {
    const { signup } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await signup(email, password, displayName);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-app flex items-center justify-center px-4 transition-theme relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full 
                        bg-zen-400/10 dark:bg-zen-400/5 blur-3xl" />
                <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full 
                        bg-zen-600/10 dark:bg-zen-600/5 blur-3xl" />
            </div>

            {/* Theme toggle */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9, rotate: 180 }}
                onClick={toggleTheme}
                className="absolute top-6 right-6 p-2.5 rounded-xl hover:bg-[var(--border)] transition-colors text-body z-10"
            >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full max-w-md"
            >
                {/* Logo */}
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                        className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-zen-500 to-zen-700
                        flex items-center justify-center shadow-xl shadow-zen-500/25"
                    >
                        <Sparkles className="w-8 h-8 text-white" />
                    </motion.div>
                    <h1 className="text-3xl font-bold text-heading tracking-tight">Begin your journey</h1>
                    <p className="text-body mt-2">Create your Zenith account</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 
                         border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm"
                        >
                            {error}
                        </motion.div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-heading" htmlFor="displayName">Name</label>
                        <input
                            id="displayName"
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            placeholder="What should we call you?"
                            maxLength={50}
                            className="w-full px-4 py-3.5 rounded-xl bg-card border border-subtle
                         text-heading placeholder:text-muted
                         focus:outline-none focus:ring-2 focus:ring-zen-400/50
                         transition-all shadow-card"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-heading" htmlFor="signup-email">Email</label>
                        <input
                            id="signup-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            autoComplete="email"
                            className="w-full px-4 py-3.5 rounded-xl bg-card border border-subtle
                         text-heading placeholder:text-muted
                         focus:outline-none focus:ring-2 focus:ring-zen-400/50
                         transition-all shadow-card"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-heading" htmlFor="signup-password">Password</label>
                        <div className="relative">
                            <input
                                id="signup-password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="At least 6 characters"
                                required
                                minLength={6}
                                autoComplete="new-password"
                                className="w-full px-4 py-3.5 rounded-xl bg-card border border-subtle
                           text-heading placeholder:text-muted
                           focus:outline-none focus:ring-2 focus:ring-zen-400/50
                           transition-all shadow-card pr-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg
                           text-muted hover:text-body transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-zen-500 to-zen-600
                       text-white font-semibold shadow-lg shadow-zen-500/25
                       hover:shadow-xl hover:shadow-zen-500/30
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-300"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Creating account...
                            </span>
                        ) : (
                            'Create Account'
                        )}
                    </motion.button>
                </form>

                <p className="text-center text-body mt-8 text-sm">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="text-zen-500 hover:text-zen-600 font-semibold transition-colors"
                    >
                        Sign in
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}
