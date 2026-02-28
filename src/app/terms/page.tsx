"use client";

import React from "react";
import { motion } from "framer-motion";

export default function TermsOfService() {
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
                        Terms of Service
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
                    {/* Section 1: Introduction */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">1</span>
                            Introduction
                        </h2>
                        <p className="leading-relaxed mb-4">
                            Welcome to Lingova. Lingova is an online language-learning platform that provides digital educational services, including but not limited to interactive lessons, exercises, videos, audio materials, AI tools, community features, and other educational resources ("Services").
                        </p>
                        <p className="leading-relaxed mb-4">
                            By accessing or using Lingova through our website or applications, you agree to comply with and be legally bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you must discontinue use of the Services immediately.
                        </p>
                        <p className="leading-relaxed font-medium text-primary-900/80">
                            These Terms constitute a legally binding agreement between you and Lingova.
                        </p>
                    </section>

                    {/* Section 2: Eligibility */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">2</span>
                            Eligibility and Age Requirements
                        </h2>
                        <p className="leading-relaxed mb-4">
                            You must be at least 13 years old to use Lingova. Users under the age of 18 must obtain permission from a parent or legal guardian before creating an account or making a purchase.
                        </p>
                        <p className="leading-relaxed mb-2">By using Lingova, you confirm that:</p>
                        <ul className="list-disc pl-6 space-y-2 mb-4 marker:text-primary-500">
                            <li>You meet the age requirements.</li>
                            <li>You have the legal capacity to enter this agreement.</li>
                            <li>Your use complies with applicable local and international laws.</li>
                        </ul>
                    </section>

                    {/* Section 3: Account Registration */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">3</span>
                            Account Registration and Security
                        </h2>
                        <p className="leading-relaxed mb-4">
                            To access certain features, you may be required to create an account. You agree to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mb-4 marker:text-primary-500">
                            <li>Provide accurate, current, and complete information.</li>
                            <li>Maintain and promptly update your information.</li>
                            <li>Keep your password confidential.</li>
                            <li>Be responsible for all activity under your account.</li>
                        </ul>
                        <p className="leading-relaxed text-sm bg-gray-50 p-4 rounded-xl border border-gray-100">
                            Lingova reserves the right to suspend or terminate accounts that provide false information or violate these Terms.
                        </p>
                    </section>

                    {/* Section 4: Services Description */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">4</span>
                            Services Description
                        </h2>
                        <p className="leading-relaxed mb-4">
                            Lingova offers digital educational content designed to improve language proficiency. Services may include:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                            {['Video lessons', 'Audio pronunciation tools', 'Interactive quizzes', 'AI-assisted learning tools', 'Downloadable resources', 'Community or discussion features'].map((item) => (
                                <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                    {item}
                                </div>
                            ))}
                        </div>
                        <p className="leading-relaxed text-slate-500 text-sm italic">
                            We reserve the right to modify, update, or discontinue any service without prior notice.
                        </p>
                    </section>

                    {/* Section 5: Payments */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">5</span>
                            Payments, Pricing, and Subscriptions
                        </h2>
                        <p className="leading-relaxed mb-4">Certain services require payment.</p>

                        <h3 className="text-lg font-bold text-primary-900 mb-2">Billing Terms</h3>
                        <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-primary-500">
                            <li>Prices are clearly displayed before purchase.</li>
                            <li>Subscriptions renew automatically unless canceled.</li>
                            <li>You authorize Lingova to charge your selected payment method.</li>
                        </ul>

                        <h3 className="text-lg font-bold text-primary-900 mb-2">Pricing Changes</h3>
                        <p className="leading-relaxed mb-6">
                            Lingova may change pricing with reasonable notice. Changes do not affect active billing cycles.
                        </p>

                        <h3 className="text-lg font-bold text-primary-900 mb-2">Payment Security</h3>
                        <p className="leading-relaxed">
                            Payments are processed through secure third-party payment processors. Lingova does not store full credit card details.
                        </p>
                    </section>

                    {/* Section 6: Refunds */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">6</span>
                            Refunds and Cancellations
                        </h2>
                        <p className="leading-relaxed">
                            Refunds are subject to the Refund Policy. Lingova may refuse refunds in cases of misuse or excessive course consumption.
                        </p>
                    </section>

                    {/* Section 7: Acceptable Use */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">7</span>
                            Acceptable Use Policy
                        </h2>
                        <p className="leading-relaxed mb-4">You agree <strong>NOT</strong> to:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                            {['Use the platform for illegal activities.', 'Copy, distribute, or resell content.', 'Attempt to hack or disrupt services.', 'Upload malicious software.', 'Harass or abuse other users.', 'Use bots or automated scraping tools.'].map((item) => (
                                <li key={item} className="flex items-start gap-2 text-slate-700 bg-red-50/50 p-2 rounded-lg border border-red-100/50">
                                    <span className="text-red-500 font-bold">✕</span> {item}
                                </li>
                            ))}
                        </ul>
                        <p className="leading-relaxed font-medium text-red-600 mt-4">
                            Violation may result in immediate termination without refund.
                        </p>
                    </section>


                    {/* Section 8: IP Rights */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">8</span>
                            Intellectual Property Rights
                        </h2>
                        <p className="leading-relaxed mb-4">
                            All platform content including logos, design, branding, lessons, software, and media are the exclusive property of Lingova or its licensors.
                        </p>
                        <p className="leading-relaxed">
                            Users receive a limited, non-transferable, non-exclusive license for personal educational use only.
                        </p>
                    </section>

                    {/* Section 9: Termination */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">9</span>
                            Termination of Access
                        </h2>
                        <p className="leading-relaxed mb-2">
                            Lingova may suspend or terminate accounts that violate these Terms without prior notice.
                        </p>
                        <p className="leading-relaxed">
                            Users may stop using the platform at any time.
                        </p>
                    </section>


                    {/* Section 10: Disclaimer */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">10</span>
                            Disclaimer of Warranties
                        </h2>
                        <p className="leading-relaxed uppercase tracking-wide font-bold text-slate-500 text-sm">
                            Lingova is provided "AS IS" without guarantees of uninterrupted availability, accuracy, or fitness for a specific purpose.
                        </p>
                    </section>

                    {/* Section 11: Liability */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">11</span>
                            Limitation of Liability
                        </h2>
                        <p className="leading-relaxed mb-2">Lingova shall not be liable for:</p>
                        <ul className="list-disc pl-6 space-y-1 mb-4 marker:text-primary-500">
                            <li>Indirect or incidental damages</li>
                            <li>Loss of data</li>
                            <li>Service downtime</li>
                            <li>Third-party service failures</li>
                        </ul>
                    </section>

                    {/* Section 12: Governing Law */}
                    <section className="mb-10">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-4 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">12</span>
                            Governing Law
                        </h2>
                        <p className="leading-relaxed">
                            These Terms shall be governed by the laws of [Insert Country].
                        </p>
                    </section>

                    {/* Section 13: Contact */}
                    <section className="mb-0 border-t border-gray-100 pt-8 mt-8">
                        <h2 className="text-xl md:text-2xl font-bold text-primary-800 mb-6 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary-600 text-sm font-bold">13</span>
                            Contact Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100">
                                <h3 className="font-bold text-primary-900 mb-2">General Inquiries</h3>
                                <a href="mailto:info@lingova.academy" className="text-blue-600 font-medium hover:underline">info@lingova.academy</a>
                            </div>
                            <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100">
                                <h3 className="font-bold text-primary-900 mb-2">User Support</h3>
                                <a href="mailto:support@lingova.academy" className="text-blue-600 font-medium hover:underline">support@lingova.academy</a>
                            </div>
                        </div>
                    </section>

                </motion.div>
            </div>
        </main>
    );
}
