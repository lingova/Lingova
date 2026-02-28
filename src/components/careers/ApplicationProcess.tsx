'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Video, UserCheck } from 'lucide-react';

const steps = [
    {
        number: '01',
        icon: <FileText className="w-6 h-6 text-white" />,
        title: 'Apply Online',
        description: 'Submit your application for a specific role or send us an open application via our talent pool.',
    },
    {
        number: '02',
        icon: <Video className="w-6 h-6 text-white" />,
        title: 'Interview & Demo',
        description: 'Meet with our team for a culture fit interview and a short demonstration of your skills.',
    },
    {
        number: '03',
        icon: <UserCheck className="w-6 h-6 text-white" />,
        title: 'Join the Team',
        description: 'Receive an offer, complete onboarding, and start making an impact with learners worldwide.',
    },
];

const ApplicationProcess = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-900 mb-4">
                        How We Hire
                    </h2>
                    <p className="text-gray-soft">
                        Our process is simple, transparent, and designed to respect your time.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row justify-center items-start relative max-w-5xl mx-auto gap-12 md:gap-8">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="flex-1 flex flex-col items-center text-center w-full"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="relative mb-6">
                                <div className="w-32 h-32 rounded-full bg-primary-50 flex items-center justify-center relative z-10">
                                    <div className="w-16 h-16 rounded-full bg-primary-600 shadow-glow flex items-center justify-center">
                                        {step.icon}
                                    </div>
                                </div>
                                <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                                    Step {step.number}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-3">
                                {step.title}
                            </h3>
                            <p className="text-gray-soft text-sm leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ApplicationProcess;
