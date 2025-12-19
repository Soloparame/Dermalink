import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isSignup = location.pathname === '/signup';

    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            if (isSignup) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;
                // For Supabase, usually you need to verify email, but can redirect or show message
                alert('Check your email for the confirmation link!');
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                navigate('/dashboard');
            }
        } catch (err: any) {
            setError(err.message || 'Authentication failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGuest = () => {
        navigate('/dashboard');
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={isSignup ? 'signup' : 'login'} // Animate on mode switch
                className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden"
            >
                <div className="px-8 py-12">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-primary">
                            {isSignup ? 'Create Account' : 'Welcome Back'}
                        </h2>
                        <p className="text-gray-500 mt-2">
                            {isSignup ? 'Join DermaLink today' : 'Sign in to continue to DermaLink'}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition disabled:opacity-70"
                        >
                            {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : (isSignup ? "Sign Up" : "Continue")}
                        </button>
                    </form>

                    <div className="mt-6 flex flex-col items-center space-y-4">
                        <div className="relative w-full text-center">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200"></div>
                            </div>
                            <span className="relative bg-white px-4 text-sm text-gray-500">Or</span>
                        </div>
                        <button
                            onClick={handleGuest}
                            className="text-primary font-medium hover:underline"
                        >
                            Continue as Guest (Demo Mode)
                        </button>
                    </div>
                </div>
                <div className="bg-slate-50 px-8 py-4 text-center">
                    <p className="text-sm text-gray-600">
                        {isSignup ? 'Already have an account?' : "Don't have an account?"}
                        <span
                            onClick={() => navigate(isSignup ? '/login' : '/signup')}
                            className="text-primary font-bold cursor-pointer ml-1"
                        >
                            {isSignup ? 'Log in' : 'Sign up'}
                        </span>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
