'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, UploadCloud } from 'lucide-react';

const TalentPool = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    return (
        <section id="talent-pool" className="py-20 bg-primary-50">
            <div className="container mx-auto px-4 max-w-xl">
                <div className="text-center mb-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-accent-light/10 text-accent font-medium text-xs mb-4">
                        Don't see a fit?
                    </span>
                    <h2 className="text-3xl font-display font-bold text-primary-900 mb-4">
                        Join Our Talent Pool
                    </h2>
                    <p className="text-gray-soft">
                        We're always looking for brilliant people. Send us your CV and we'll keep you in mind for future openings.
                    </p>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-card border border-gray-100 relative overflow-hidden">
                    {submitted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                        >
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Send className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-2">Application Received!</h3>
                            <p className="text-gray-soft">Thanks for your interest. We'll be in touch if a suitable role opens up.</p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="mt-6 text-primary-600 hover:text-primary-700 font-medium text-sm underline"
                            >
                                Send another application
                            </button>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-primary-900 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50/50"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-primary-900 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50/50"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-primary-900 mb-1">Area of Interest</label>
                                <select
                                    id="role"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50/50 text-gray-700"
                                >
                                    <option>Teaching (English)</option>
                                    <option>Teaching (French)</option>
                                    <option>Teaching (Arabic)</option>
                                    <option>Curriculum Design</option>
                                    <option>Marketing / Sales</option>
                                    <option>Engineering / Product</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:bg-gray-50/50 transition-colors cursor-pointer group">
                                <UploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2 group-hover:text-primary-500 transition-colors" />
                                <span className="text-sm text-gray-500 block">Click to upload CV (PDF only)</span>
                                <input type="file" className="hidden" accept=".pdf" />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl shadow-lg shadow-primary-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                            >
                                <Send className="w-4 h-4" /> Submit Application
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TalentPool;
