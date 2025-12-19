import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Consultation: React.FC = () => {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        concern: '',
        region: '',
        contact: 'phone'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center p-8 max-w-md w-full"
                >
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Sent!</h2>
                    <p className="text-gray-600 mb-8">
                        A certified dermatologist will review your case and contact you via {formData.contact} within 24 hours.
                    </p>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="btn-primary w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90"
                    >
                        Go to Dashboard
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Request Virtual Consultation</h1>
            <p className="text-gray-500 mb-8">Fill in the details below to connect with a specialist.</p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition"
                        placeholder="Abebe Kebede"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Region / City</label>
                    <select
                        required
                        name="region"
                        value={formData.region}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition bg-white"
                    >
                        <option value="">Select your region</option>
                        <option value="Addis Ababa">Addis Ababa</option>
                        <option value="Oromia">Oromia</option>
                        <option value="Amhara">Amhara</option>
                        <option value="SNNPR">SNNPR</option>
                        <option value="Tigray">Tigray</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Primary Skin Concern</label>
                    <textarea
                        required
                        name="concern"
                        value={formData.concern}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary outline-none transition"
                        placeholder="Describe your symptoms (itching, redness, duration)..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Method</label>
                    <div className="grid grid-cols-2 gap-4">
                        <label className={`cursor-pointer border rounded-lg p-4 flex items-center justify-center space-x-2 transition ${formData.contact === 'phone' ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>
                            <input
                                type="radio"
                                name="contact"
                                value="phone"
                                checked={formData.contact === 'phone'}
                                onChange={handleChange}
                                className="hidden"
                            />
                            <span>Phone Call</span>
                        </label>
                        <label className={`cursor-pointer border rounded-lg p-4 flex items-center justify-center space-x-2 transition ${formData.contact === 'email' ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>
                            <input
                                type="radio"
                                name="contact"
                                value="email"
                                checked={formData.contact === 'email'}
                                onChange={handleChange}
                                className="hidden"
                            />
                            <span>Email</span>
                        </label>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-primary/90 transition transform hover:-translate-y-1"
                    >
                        Submit Request
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Consultation;
