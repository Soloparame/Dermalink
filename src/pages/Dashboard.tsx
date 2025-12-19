import React from 'react';
import { Calendar, Activity } from 'lucide-react';

const Dashboard: React.FC = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary">My Dashboard</h1>
                    <p className="text-gray-500">Welcome back, Guest User</p>
                </div>
                <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    GU
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Main Stats / Overview */}
                <div className="md:col-span-2 space-y-8">
                    {/* Recent Assessments */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            <Activity className="w-5 h-5 mr-2 text-primary" />
                            Recent Assessments
                        </h2>
                        <div className="space-y-4">
                            {[1].map((_, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-slate-200 rounded-lg overflow-hidden">
                                            {/* Placeholder for stored image */}
                                            <div className="w-full h-full bg-slate-300"></div>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900">Skin Analysis #104</div>
                                            <div className="text-sm text-gray-500">Dec 11, 2024 • Hyperpigmentation</div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full">Pending Review</span>
                                </div>
                            ))}
                            {/* Empty State visual if needed */}
                        </div>
                    </div>

                    {/* Recommended Routines */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended Routine</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="border border-gray-200 rounded-lg p-4">
                                <span className="text-xs font-bold text-secondary uppercase">Morning</span>
                                <h3 className="font-semibold text-gray-900 mt-1">Gentle Cleanser</h3>
                                <p className="text-sm text-gray-500 mt-2">Use a sulfate-free cleanser to wash face.</p>
                            </div>
                            <div className="border border-gray-200 rounded-lg p-4">
                                <span className="text-xs font-bold text-primary uppercase">Evening</span>
                                <h3 className="font-semibold text-gray-900 mt-1">Moisturizer</h3>
                                <p className="text-sm text-gray-500 mt-2">Apply aloe-vera based moisturizer before bed.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    {/* Upcoming */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Upcoming Appointments</h2>
                        <div className="p-4 bg-primary/5 rounded-lg text-center">
                            <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
                            <p className="text-gray-900 font-medium">No upcoming visits</p>
                            <button className="mt-3 text-sm text-primary font-bold hover:underline">Book Consultation</button>
                        </div>
                    </div>

                    {/* Payments (Non-functional) */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 opacity-60 relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center backdrop-blur-[1px]">
                            <span className="bg-gray-800 text-white text-xs px-2 py-1 rounded">Coming Soon</span>
                        </div>
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Payment Methods</h2>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-8 h-5 bg-blue-900 rounded"></div>
                            <span className="text-sm text-gray-600">•••• 4242</span>
                        </div>
                        <button className="w-full py-2 border border-gray-300 rounded text-sm font-medium">Add New Card</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
