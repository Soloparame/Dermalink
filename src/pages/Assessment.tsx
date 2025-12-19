import React, { useState, useRef } from 'react';
import { Upload, X, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Assessment: React.FC = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<any | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selected = e.target.files[0];
            setFile(selected);
            setPreview(URL.createObjectURL(selected));
            // Simulate auto-start analysis or wait for button
            setResult(null);
        }
    };

    const runAnalysis = () => {
        console.log("Analyzing file:", file);
        setAnalyzing(true);
        // Simulate API call
        setTimeout(() => {
            setAnalyzing(false);
            setResult({
                condition: "Hyperpigmentation",
                confidence: "87%",
                severity: "Mild",
                description: "Common condition where patches of skin become darker in color than the normal surrounding skin.",
                nextStep: "Book Virtual Guidance"
            });
        }, 2500); // 2.5s delay
    };

    const clearSelection = () => {
        setFile(null);
        setPreview(null);
        setResult(null);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-primary mb-2">AI Skin Assessment</h1>
            <p className="text-gray-500 mb-8">Upload a clear photo of the affected area for a preliminary analysis.</p>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Upload Section */}
                <div className="space-y-4">
                    {!preview ? (
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="border-2 border-dashed border-gray-300 rounded-2xl h-80 flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-gray-50 transition p-6 text-center"
                        >
                            <div className="bg-primary/10 p-4 rounded-full mb-4">
                                <Upload className="w-8 h-8 text-primary" />
                            </div>
                            <p className="text-lg font-medium text-gray-700">Click to upload photo</p>
                            <p className="text-sm text-gray-400 mt-2">JPG, PNG up to 5MB</p>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                        </div>
                    ) : (
                        <div className="relative rounded-2xl overflow-hidden h-80 shadow-md">
                            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                            <button
                                onClick={clearSelection}
                                className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white text-gray-700 transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            {!result && !analyzing && (
                                <div className="absolute bottom-4 left-0 right-0 px-4">
                                    <button
                                        onClick={runAnalysis}
                                        className="w-full py-3 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-primary/90 transition"
                                    >
                                        Analyze Photo
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Analysis/Result Section */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        {analyzing && (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center h-80 bg-white rounded-2xl shadow border border-gray-100 p-8 text-center"
                            >
                                <div className="relative mb-6">
                                    <div className="w-16 h-16 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Scan className="w-6 h-6 text-primary" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Analyzing Image...</h3>
                                <p className="text-gray-500 mt-2">Our AI is checking for common skin conditions.</p>
                            </motion.div>
                        )}

                        {result && (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 h-full flex flex-col"
                            >
                                <div className="flex items-center space-x-3 mb-6">
                                    <div className="bg-green-100 p-2 rounded-full">
                                        <Check className="w-6 h-6 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Analysis Complete</h3>
                                </div>

                                <div className="mb-6">
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Possible Condition</p>
                                    <h2 className="text-3xl font-extrabold text-primary mt-1">{result.condition}</h2>
                                    <div className="flex space-x-4 mt-3">
                                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">Confidence: {result.confidence}</span>
                                        <span className="bg-slate-100 text-slate-800 text-xs px-2 py-1 rounded-full font-medium">Severity: {result.severity}</span>
                                    </div>
                                </div>

                                <p className="text-gray-600 mb-6 flex-grow">{result.description}</p>

                                <div className="mt-auto">
                                    <p className="text-sm text-gray-500 mb-3">Suggested Next Step:</p>
                                    <button
                                        onClick={() => navigate('/consultation')}
                                        className="w-full flex items-center justify-center py-3 bg-secondary text-white font-bold rounded-lg hover:bg-secondary/90 transition"
                                    >
                                        {result.nextStep}
                                        <ArrowRight className="w-5 h-5 ml-2" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {!analyzing && !result && (
                            <div className="h-80 flex items-center justify-center border border-gray-100 rounded-2xl bg-gray-50 text-gray-400 text-center p-8">
                                <div>
                                    <p>Results will appear here after analysis.</p>
                                </div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="mt-12 p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-800">
                <strong>Disclaimer:</strong> This AI tool is for educational purposes only and does not replace professional medical advice. Always consult a certified dermatologist.
            </div>
        </div>
    );
};

// Simple scan icon for the loader
const Scan = (props: any) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    </svg>
)

export default Assessment;
