import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

/**
 * AuthProvider - manages authentication state globally
 * Handles login, signup, logout, and persistent sessions via JWT
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('zenith_token'));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // On mount, verify existing token
    useEffect(() => {
        if (token) {
            authAPI.getProfile()
                .then(data => {
                    setUser(data.user);
                    setLoading(false);
                })
                .catch(() => {
                    localStorage.removeItem('zenith_token');
                    setToken(null);
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        setError(null);
        try {
            const data = await authAPI.login(email, password);
            localStorage.setItem('zenith_token', data.token);
            setToken(data.token);
            setUser(data.user);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const signup = async (email, password, displayName) => {
        setError(null);
        try {
            const data = await authAPI.signup(email, password, displayName);
            localStorage.setItem('zenith_token', data.token);
            setToken(data.token);
            setUser(data.user);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const logout = () => {
        localStorage.removeItem('zenith_token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            user, token, loading, error,
            login, signup, logout,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
}
