import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api';
import { toast } from 'sonner';

interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
    role: 'student' | 'admin';
    walletAddress?: string;
    walletType?: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isAdmin: boolean;
    isLoading: boolean;
    login: (userData: any, token: string) => void;
    logout: (message?: string) => void;
    checkAuth: () => Promise<void>;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize from exact localStorage on first load
    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            try {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
                // Verify token is still valid with backend
                checkAuth();
            } catch (error) {
                logout();
            }
        } else {
            setIsLoading(false);
        }
    }, []);

    const checkAuth = async () => {
        try {
            const response = await api.get('/auth/profile');
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
            logout();
        } finally {
            setIsLoading(false);
        }
    };

    const login = (userData: User, jwtToken: string) => {
        setUser(userData);
        setToken(jwtToken);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', jwtToken);
    };

    const logout = (message?: string) => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        toast.success(typeof message === 'string' ? message : 'Logged out successfully');
    };

    // 20 minutes inactivity timeout
    useEffect(() => {
        let inactivityTimer: NodeJS.Timeout;

        const resetTimer = () => {
            if (inactivityTimer) clearTimeout(inactivityTimer);
            if (token && user) {
                // 20 minutes = 20 * 60 * 1000 = 1200000 ms
                inactivityTimer = setTimeout(() => {
                    logout('Session expired due to inactivity. Please log in again.');
                }, 1200000);
            }
        };

        const events = ['mousemove', 'keydown', 'click', 'scroll'];
        
        const handleActivity = () => {
            resetTimer();
        };

        if (token && user) {
            resetTimer(); // Initialize timer
            events.forEach(event => window.addEventListener(event, handleActivity));
        }

        return () => {
            if (inactivityTimer) clearTimeout(inactivityTimer);
            events.forEach(event => window.removeEventListener(event, handleActivity));
        };
    }, [token, user]);

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!token && !!user,
                isAdmin: user?.role === 'admin',
                isLoading,
                login,
                logout,
                checkAuth,
                setUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
