import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            setIsOpen(false);
            setIsProfileOpen(false);
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    const isAuthPage = location.pathname.includes('/login') || location.pathname.includes('/signup');

    if (isAuthPage) return null;

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Assessment', path: '/assessment' },
        { name: 'Consultation', path: '/consultation' },
        { name: 'Dashboard', path: '/dashboard' },
    ];

    return (
        <nav
            className={`fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-300 ${scrolled ? 'top-4' : 'top-6'
                } w-[90%] max-w-5xl bg-white/70 dark:bg-slate-900/80 backdrop-blur-lg border border-white/20 dark:border-slate-700 shadow-xl rounded-full`}
        >
            <div className="px-6 py-3 md:px-8 md:py-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center group shrink-0">
                    <img
                        src="/images/download-removebg-preview (1).png"
                        alt="DermaLink"
                        className="h-10 w-10 object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="ml-3 text-lg font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent hidden sm:block">
                        DermaLink
                    </span>
                </Link>

                {/* Desktop Links - Centered */}
                <div className="hidden md:flex items-center justify-center space-x-8 absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`relative text-sm font-medium transition-colors duration-200 ${location.pathname === link.path
                                    ? 'text-blue-600 dark:text-blue-400'
                                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            {link.name}
                            {location.pathname === link.path && (
                                <motion.div
                                    layoutId="underline"
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full"
                                />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Auth / Profile & Mobile Toggle */}
                <div className="flex items-center space-x-4 shrink-0">
                    <div className="hidden md:flex items-center space-x-4">
                        {!user ? (
                            <>
                                <Link to="/login" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
                                    Log in
                                </Link>
                                <Link to="/signup">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-lg shadow-slate-200 dark:shadow-none"
                                    >
                                        Sign Up
                                    </motion.button>
                                </Link>
                            </>
                        ) : (
                            <div className="relative relative-dropdown">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center space-x-2 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none"
                                >
                                    <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                        <User size={18} />
                                    </div>
                                    <span className="text-sm font-medium max-w-[100px] truncate hidden lg:block">
                                        {user.email?.split('@')[0]}
                                    </span>
                                    <ChevronDown size={16} className={`transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 mt-4 w-56 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 py-2 overflow-hidden"
                                        >
                                            <div className="px-4 py-3 border-b border-slate-50 dark:border-slate-700">
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Signed in as</p>
                                                <p className="text-sm text-slate-900 dark:text-white font-medium truncate">{user.email}</p>
                                            </div>
                                            <Link
                                                to="/dashboard"
                                                onClick={() => setIsProfileOpen(false)}
                                                className="block px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-blue-600"
                                            >
                                                Dashboard
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 flex items-center space-x-2"
                                            >
                                                <LogOut size={16} />
                                                <span>Sign Out</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="inline-flex items-center justify-center p-2 w-10 h-10 text-slate-500 dark:text-slate-400 rounded-full md:hidden hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none"
                    >
                        <span className="sr-only">Open main menu</span>
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-full left-0 right-0 mt-2 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-3xl border border-white/20 dark:border-slate-700 shadow-xl overflow-hidden md:hidden"
                    >
                        <ul className="flex flex-col space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block py-3 px-4 rounded-xl text-sm font-medium transition-colors ${location.pathname === link.path
                                                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            {!user ? (
                                <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-700 grid grid-cols-2 gap-3">
                                    <Link
                                        to="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-center py-3 px-4 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-center py-3 px-4 rounded-xl text-sm font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <div className="h-px bg-slate-100 dark:border-slate-700 my-2"></div>
                                    <div className="px-4 py-2">
                                        <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-300 mb-2">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                                <User size={16} />
                                            </div>
                                            <span className="text-sm font-medium truncate">{user.email}</span>
                                        </div>
                                    </div>
                                    <li>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left py-3 px-4 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center space-x-2"
                                        >
                                            <LogOut size={16} />
                                            <span>Sign Out</span>
                                        </button>
                                    </li>
                                </>
                            )}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
