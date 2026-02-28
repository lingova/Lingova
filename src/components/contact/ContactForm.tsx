"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export default function ContactForm() {
    const [formData, setFormData] = useState<ContactFormData>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error: any) {
            console.error("Contact form error:", error);
            setStatus("error");
            setErrorMessage(error.message || "Failed to send message. Please try again.");
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto bg-white rounded-3xl shadow-premium p-6 md:p-10 relative overflow-hidden">
            {/* Decorative gradient overlay */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary-600 to-teal-400" />

            <div className="text-center mb-10">
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl md:text-3xl font-bold text-primary-900 mb-3"
                >
                    Send us an email
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-primary-500 text-lg"
                >
                    Send your message using the form below
                </motion.p>
            </div>

            {status === "success" ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                >
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent!</h3>
                    <p className="text-green-700">
                        Your message has been sent successfully. We’ll get back to you soon.
                    </p>
                    <Button
                        variant="outline"
                        className="mt-6"
                        onClick={() => setStatus("idle")}
                    >
                        Send another message
                    </Button>
                </motion.div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-5">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-semibold text-primary-700">
                                    Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your full name"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none bg-gray-50/50 focus:bg-white"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-semibold text-primary-700">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none bg-gray-50/50 focus:bg-white"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-semibold text-primary-700">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help?"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none bg-gray-50/50 focus:bg-white"
                                />
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-2 h-full">
                            <label htmlFor="message" className="text-sm font-semibold text-primary-700">
                                Message <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us what's on your mind..."
                                rows={8}
                                className="w-full h-[calc(100%-2rem)] px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none bg-gray-50/50 focus:bg-white resize-none"
                            />
                        </div>
                    </div>

                    {status === "error" && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3"
                        >
                            <AlertCircle size={20} />
                            <p>{errorMessage}</p>
                        </motion.div>
                    )}

                    <div className="flex justify-center pt-4">
                        <Button
                            type="submit"
                            size="lg"
                            disabled={status === "loading"}
                            className="bg-gradient-to-r from-primary-600 to-teal-500 hover:from-primary-700 hover:to-teal-600 text-white shadow-lg shadow-teal-500/20 px-10 py-6 text-lg rounded-xl transition-all hover:-translate-y-1 w-full md:w-auto min-w-[200px]"
                        >
                            {status === "loading" ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="animate-spin" /> Sending...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    Send Message <Send size={18} />
                                </span>
                            )}
                        </Button>
                    </div>
                </form>
            )}
        </div>
    );
}
