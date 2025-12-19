import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const location = useLocation();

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
        <nav className="fixed w-full z-50 top-0 start-0 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm transition-all duration-300">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link to="/" className="flex items-center group">
                    <img
                        src="/images/download-removebg-preview (1).png"
                        alt="DermaLink"
                        className="h-12 w-12 object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="ml-3 text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">DermaLink</span>
                </Link>

                <div className="flex items-center space-x-6">
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`relative text-sm font-medium transition-colors duration-200 ${location.pathname === link.path
                                        ? 'text-blue-600'
                                        : 'text-slate-600 hover:text-slate-900'
                                    }`}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center space-x-4">
                        {!user ? (
                            <>
                                <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                                    Log in
                                </Link>
                                <Link to="/signup">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="hidden md:block bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
                                    >
                                        Sign Up
                                    </motion.button>
                                </Link>
                            </>
                        ) : (
                            <div className="relative relative-dropdown hidden md:block">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 transition-colors focus:outline-none"
                                >
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <User size={18} />
                                    </div>
                                    <span className="text-sm font-medium max-w-[100px] truncate">
                                        {user.email?.split('@')[0]}
                                    </span>
                                    <ChevronDown size={16} className={`transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 overflow-hidden"
                                        >
                                            <div className="px-4 py-3 border-b border-slate-50">
                                                <p className="text-xs text-slate-500">Signed in as</p>
                                                <p className="text-sm text-slate-900 font-medium truncate">{user.email}</p>
                                            </div>
                                            <Link
                                                to="/dashboard"
                                                onClick={() => setIsProfileOpen(false)}
                                                className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                                            >
                                                Dashboard
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-red-50 hover:text-red-600 flex items-center space-x-2"
                                            >
                                                <LogOut size={16} />
                                                <span>Sign Out</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-slate-500 rounded-lg md:hidden hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-200"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-slate-100 bg-white overflow-hidden shadow-lg"
                    >
                        <ul className="flex flex-col p-4 space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.path
                                                ? 'bg-blue-50 text-blue-600'
                                                : 'text-slate-600 hover:bg-slate-50'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            {!user ? (
                                <>
                                    <div className="h-px bg-slate-100 my-2"></div>
                                    <li>
                                        <Link
                                            to="/login"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-2.5 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50"
                                        >
                                            Log in
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/signup"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-2.5 px-4 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800"
                                        >
                                            Sign Up
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <div className="h-px bg-slate-100 my-2"></div>
                                    <div className="px-4 py-2">
                                        <div className="flex items-center space-x-2 text-slate-600 mb-2">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                                <User size={16} />
                                            </div>
                                            <span className="text-sm font-medium truncate">{user.email}</span>
                                        </div>
                                    </div>
                                    <li>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left py-2.5 px-4 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 flex items-center space-x-2"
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
