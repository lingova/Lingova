"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-gray-50 pt-24 pb-16 lg:pt-32 lg:pb-24">
            <div className="container-custom max-w-4xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="mb-12 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-bold text-primary-900 mb-4 font-display"
                    >
                        Privacy Policy
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500 text-sm uppercase tracking-wider font-semibold"
                    >
                        Last Updated: February 17, 2026
                    </motion.p>
                </div>

                {/* Content Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 prose prose-lg prose-indigo max-w-none text-slate-600"
                >
                    {/* Section 1: Information Collection */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">1</span>
                            Information We Collect
                        </h2>
                        <p className="leading-relaxed mb-4">We may collect:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                "Name and email address",
                                "Login credentials",
                                "Payment confirmation data",
                                "Device and browser information",
                                "Usage analytics",
                                "Cookies and tracking data"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                    <span className="text-sm font-medium text-slate-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Section 2: How We Use Information */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">2</span>
                            How We Use Information
                        </h2>
                        <ul className="space-y-3 mb-4">
                            {[
                                "Deliver and improve services",
                                "Personalize learning experience",
                                "Customer support",
                                "Fraud prevention",
                                "Communication and notifications"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Section 3: Legal Basis */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">3</span>
                            Legal Basis for Processing
                        </h2>
                        <p className="leading-relaxed mb-2">We process data based on:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-primary-500">
                            <li>User consent</li>
                            <li>Contractual necessity</li>
                            <li>Legal compliance</li>
                            <li>Legitimate business interests</li>
                        </ul>
                    </section>

                    {/* Section 4: Data Sharing */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">4</span>
                            Data Sharing
                        </h2>
                        <p className="leading-relaxed mb-4 font-medium text-primary-900">
                            We do not sell personal data.
                        </p>
                        <p className="leading-relaxed mb-2">We may share limited data with:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-primary-500">
                            <li>Payment processors</li>
                            <li>Analytics providers</li>
                            <li>Hosting infrastructure partners</li>
                        </ul>
                    </section>

                    {/* Section 5: Cookies */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">5</span>
                            Cookies and Tracking
                        </h2>
                        <p className="leading-relaxed mb-2">Cookies help us:</p>
                        <ul className="list-disc pl-6 space-y-2 mb-4 marker:text-primary-500">
                            <li>Remember preferences</li>
                            <li>Measure performance</li>
                            <li>Improve user experience</li>
                        </ul>
                        <p className="text-sm bg-blue-50 text-blue-800 px-4 py-2 rounded-lg inline-block">
                            Users can disable cookies in browser settings.
                        </p>
                    </section>

                    {/* Section 6: Security */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">6</span>
                            Data Security
                        </h2>
                        <p className="leading-relaxed flex items-center gap-2">
                            <span className="text-2xl">🔒</span>
                            We apply industry-standard safeguards including encryption, firewalls, and restricted access controls.
                        </p>
                    </section>

                    {/* Section 7: User Rights */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">7</span>
                            User Rights
                        </h2>
                        <p className="leading-relaxed mb-2">Users may request:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                            {['Access to data', 'Correction of data', 'Deletion of data', 'Restriction of processing'].map((right) => (
                                <div key={right} className="border border-gray-100 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors">
                                    <span className="font-medium text-slate-700">{right}</span>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-1">To submit a request, contact:</p>
                            <a href="mailto:support@lingova.academy" className="text-blue-600 font-bold hover:underline">support@lingova.academy</a>
                        </div>
                    </section>

                    {/* Section 8: Children's Privacy */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">8</span>
                            Children's Privacy
                        </h2>
                        <p className="leading-relaxed">
                            We do not knowingly collect personal data from children under 13 without parental consent.
                        </p>
                    </section>

                    {/* Section 9: Updates */}
                    <section className="mb-0">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">9</span>
                            Policy Updates
                        </h2>
                        <p className="leading-relaxed">
                            We may update this Privacy Policy periodically. Continued use indicates acceptance.
                        </p>
                    </section>

                </motion.div>
            </div>
        </main>
    );
}
