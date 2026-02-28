"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-gray-50/50">
            {/* Hero Section */}
            <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
                {/* Full-width gradient background: Light Blue -> Light Blue-Green */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-teal-400 z-0">
                    {/* Subtle overlay texture/shapes */}
                    <div className="absolute inset-0 opacity-10 bg-[url('/images/grid-pattern.svg')]"></div>
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/20 to-transparent"></div>
                </div>

                <div className="container-custom relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight"
                    >
                        Get in touch!
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-2xl md:text-3xl font-medium text-blue-100 mb-6"
                    >
                        We’d love to hear from you.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-blue-100/90 max-w-2xl mx-auto mb-12"
                    >
                        Our mission is to make language learning easy, global, and premium.
                    </motion.p>

                    {/* Floating Icons */}
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                        {[
                            { src: "/images/feedback.png", label: "Send feedback" },
                            { src: "/images/story.png", label: "Share your story" },
                            { src: "/images/management-team.png", label: "Send your ideas" },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                className="flex flex-col items-center gap-3 group"
                            >
                                <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 shadow-lg group-hover:bg-white/20 transition-all duration-300 group-hover:-translate-y-1 overflow-hidden relative">
                                    <Image
                                        src={item.src}
                                        alt={item.label}
                                        width={48}
                                        height={48}
                                        className="w-12 h-12 object-contain"
                                    />
                                </div>
                                <span className="text-sm font-medium text-blue-50/80 uppercase tracking-wide">
                                    {item.label}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="relative -mt-12 pb-20 z-20 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <ContactForm />
                </motion.div>
            </section>

            {/* Contact Details Section */}
            <section className="pb-20 pt-10 px-4 relative z-10">
                <div className="container-custom max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Support Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-3xl p-8 border border-blue-100 shadow-sm text-center"
                        >
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-2">Customer Support</h3>
                            <a href="mailto:support@lingova.academy" className="text-lg font-bold text-blue-600 hover:underline block mb-4">
                                support@lingova.academy
                            </a>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                Response: 24–48 business hours
                            </div>
                        </motion.div>

                        {/* General Info Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm text-center"
                        >
                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-2">General / Legal / Business</h3>
                            <a href="mailto:info@lingova.academy" className="text-lg font-bold text-slate-700 hover:underline block mb-4">
                                info@lingova.academy
                            </a>
                            <p className="text-slate-500 text-sm">
                                For inquiries, partnerships, and legal matters
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Decorative Circles */}
            <div className="fixed top-1/2 left-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
            <div className="fixed bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        </main>
    );
}
