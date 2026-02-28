"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, Clock, CreditCard } from "lucide-react";

export default function RefundPolicy() {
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
                        Refund & Cancellation Policy
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500 text-sm uppercase tracking-wider font-semibold"
                    >
                        Fair, Transparent, and Simple
                    </motion.p>
                </div>

                {/* Content Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid gap-8"
                >

                    {/* Refund Window */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Clock size={120} />
                        </div>
                        <h2 className="text-2xl font-bold text-primary-900 mb-4 flex items-center gap-3">
                            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                                <Clock size={24} />
                            </div>
                            Refund Window
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed border-l-4 border-blue-500 pl-4 py-1">
                            Refunds may be requested within <strong>14 days of purchase</strong> if course consumption is minimal.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Non-Refundable */}
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                            <h2 className="text-xl font-bold text-primary-900 mb-6 flex items-center gap-3">
                                <div className="p-2 bg-red-50 rounded-lg text-red-500">
                                    <AlertCircle size={24} />
                                </div>
                                Non-Refundable Situations
                            </h2>
                            <ul className="space-y-4">
                                {[
                                    "Extensive course completion",
                                    "Promotional discounts",
                                    "Abuse of refund system"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-600">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Subscription Cancellation */}
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                            <h2 className="text-xl font-bold text-primary-900 mb-6 flex items-center gap-3">
                                <div className="p-2 bg-green-50 rounded-lg text-green-600">
                                    <CreditCard size={24} />
                                </div>
                                Subscription Cancellation
                            </h2>
                            <p className="text-slate-600 mb-4 leading-relaxed">
                                Users may cancel anytime.
                            </p>
                            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl text-green-800 text-sm font-medium">
                                <CheckCircle size={18} />
                                Access continues until billing cycle ends.
                            </div>
                        </div>
                    </div>

                    {/* Contact for Refunds */}
                    <div className="bg-primary-900 rounded-3xl p-8 md:p-10 text-center text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-2xl font-bold mb-3">Need to request a refund?</h2>
                            <p className="text-blue-100 mb-6">We're here to help. Contact our support team directly.</p>
                            <a
                                href="mailto:support@lingova.academy"
                                className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary-900 font-bold rounded-full hover:bg-blue-50 transition-colors"
                            >
                                support@lingova.academy
                            </a>
                        </div>

                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                    </div>

                </motion.div>
            </div>
        </main>
    );
}
