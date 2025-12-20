import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scan, UserPlus, DollarSign, ArrowRight, CheckCircle, User, Clock, Shield, Smartphone, HeartPulse, Award, MessageCircle } from 'lucide-react';

// Stats component to show key metrics
const Stats = () => {
    const stats = [
        { value: '10,000+', label: 'Patients Served', icon: <User className="w-6 h-6" /> },
        { value: '50+', label: 'Expert Dermatologists', icon: <Award className="w-6 h-6" /> },
        { value: '95%', label: 'Satisfaction Rate', icon: <HeartPulse className="w-6 h-6" /> },
        { value: '24/7', label: 'Support Available', icon: <Clock className="w-6 h-6" /> },
    ];

    return (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 mb-4">
                                {stat.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// HowItWorks component
const HowItWorks = () => {
    const steps = [
        {
            icon: <Smartphone className="w-8 h-8" />,
            title: "1. Download & Sign Up",
            description: "Get started by creating your account in minutes. No long forms, just basic info to get you going."
        },
        {
            icon: <Scan className="w-8 h-8" />,
            title: "2. Upload & Analyze",
            description: "Take a photo of your skin concern and our AI will provide an instant preliminary assessment."
        },
        {
            icon: <UserPlus className="w-8 h-8" />,
            title: "3. Connect with Experts",
            description: "Get matched with a board-certified dermatologist for a virtual consultation at your convenience."
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "4. Get Treatment Plan",
            description: "Receive personalized treatment recommendations and prescriptions delivered to your local pharmacy."
        }
    ];

    return (
        <section className="py-16 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                        How DermaLink Works
                    </h2>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
                        Simple steps to better skin health, powered by technology and expert care
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 bg-slate-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                                {step.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                {step.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Testimonial component
const Testimonials = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % 3);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const testimonials = [
        {
            quote: "DermaLink made it so easy to get professional skin advice without leaving my home. The dermatologist was very knowledgeable and caring.",
            author: "Amina K.",
            role: "Teacher, Addis Ababa"
        },
        {
            quote: "As someone living in a rural area, accessing quality dermatology care was nearly impossible. DermaLink has been a game-changer for my family.",
            author: "Tewodros M.",
            role: "Farmer, Amhara Region"
        },
        {
            quote: "The AI analysis was surprisingly accurate and the follow-up consultation with the dermatologist was very professional. Highly recommended!",
            author: "Sara D.",
            role: "Student, Adama"
        }
    ];

    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Trusted by Patients Across Ethiopia</h2>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
                        Real stories from real people who've transformed their skin health
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentTestimonial}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-10"
                        >
                            <div className="flex items-center justify-center mb-6">
                                {[0, 1, 2].map((i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentTestimonial(i)}
                                        className={`w-3 h-3 mx-1 rounded-full transition-colors ${i === currentTestimonial ? 'bg-primary' : 'bg-gray-300'}`}
                                        aria-label={`Go to testimonial ${i + 1}`}
                                    />
                                ))}
                            </div>
                            <div className="text-center">
                                <MessageCircle className="w-10 h-10 text-blue-500 mx-auto mb-6" />
                                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 italic mb-8">
                                    "{testimonials[currentTestimonial].quote}"
                                </p>
                                <div className="font-medium text-gray-900 dark:text-white">
                                    {testimonials[currentTestimonial].author}
                                </div>
                                <div className="text-sm text-gray-500">
                                    {testimonials[currentTestimonial].role}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

const LandingPage: React.FC = () => {

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-16 md:pt-48 md:pb-32">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        {/* Left column */}
                        <div className="text-center lg:text-left">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
                            >
                                <span className="block">Affordable Dermatology</span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                                    For Every Ethiopian
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0"
                            >
                                Get instant skin assessments and connect with certified dermatologists from the comfort of your home.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                            >
                                <Link
                                    to="/consultation"
                                    className="px-8 py-4 bg-gradient-to-r from-primary to-blue-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    Get Started
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <a
                                    href="#how-it-works"
                                    className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                                >
                                    How It Works
                                </a>
                            </motion.div>

                            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                    <span>Certified Dermatologists</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                    <span>24/7 Support</span>
                                </div>
                            </div>
                        </div>

                        {/* Right column */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative mt-12 lg:mt-0"
                        >
                            <div className="relative z-10 w-full max-w-md mx-auto">
                                <div className="relative">
                                    <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-blue-600/20 rounded-3xl blur-xl opacity-70"></div>
                                    <img
                                        src="/images/woman-with-clean-skin-care-in-cartoon-style-touching-her-face-vector-removebg-preview.png"
                                        alt="Happy woman with healthy skin"
                                        className="relative z-10 w-full h-auto drop-shadow-2xl"
                                    />
                                </div>

                                {/* Floating elements */}
                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -left-4 -top-8 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg z-20"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-800 dark:text-white">24/7 Support</span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 15, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                    className="absolute -right-4 -bottom-8 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg z-20"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                                            <User className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-800 dark:text-white">Expert Doctors</span>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="bg-slate-50 py-16">
                <div className="max-w-screen-xl px-4 mx-auto lg:px-6">
                    <div className="text-center mb-16">
                        <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">Why Choose DermaLink?</h2>
                        <p className="text-gray-500 sm:text-xl">Professional care, simplified tech, accessible pricing.</p>
                    </div>
                    <div className="space-y-8 md:grid md:grid-cols-3 md:gap-12 md:space-y-0">
                        {[
                            { icon: Scan, title: "AI-Assisted Skin Check", desc: "Instant preliminary analysis of your skin condition using advanced imaging tech." },
                            { icon: UserPlus, title: "Virtual Dermatologist", desc: "Connect with certified specialists via video or chat for a full diagnosis." },
                            { icon: DollarSign, title: "Low-Cost Digital Access", desc: "Affordable consultation fees and free initial assessments." }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md border border-gray-100"
                            >
                                <div className="flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-primary/10 text-primary">
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                                <p className="text-gray-500 text-center">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <Stats />

            {/* How It Works */}
            <HowItWorks />

            {/* Testimonials */}
            <Testimonials />

            {/* CTA Section */}
            <section className="relative py-24 overflow-hidden bg-slate-900 isolate">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900 to-indigo-900/40" />
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
                        Ready to transform your skin health?
                    </h2>
                    <p className="text-xl md:text-2xl mb-10 text-gray-300 max-w-2xl mx-auto">
                        Join thousands of Ethiopians who trust DermaLink for their dermatology needs.
                    </p>
                    <Link
                        to="/signup"
                        className="inline-flex items-center justify-center px-10 py-5 bg-white text-slate-900 text-lg font-bold rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300 group"
                    >
                        Get Started for Free
                        <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
