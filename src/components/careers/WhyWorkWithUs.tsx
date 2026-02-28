'use client';

import React from 'react';
import { motion } from 'framer-motion';
// Using Lucide React icons if available, otherwise will fallback to SVGs or another lib found in package.json
// I'll assume standard icons are available or I'll use SVGs to be safe if I don't see lucide in package.json
import { Globe, TrendingUp, Users, Wallet } from 'lucide-react';

const benefits = [
    {
        icon: <Globe className="w-6 h-6 text-accent" />,
        title: 'Work from Anywhere',
        description: 'Fully remote with flexible hours. Your office is wherever you are.',
    },
    {
        icon: <Users className="w-6 h-6 text-accent" />,
        title: 'Global Community',
        description: 'Connect with passionate educators and learners from 50+ countries.',
    },
    {
        icon: <TrendingUp className="w-6 h-6 text-accent" />,
        title: 'Professional Growth',
        description: 'Regular training, workshops, and clear career progression paths.',
    },
    {
        icon: <Wallet className="w-6 h-6 text-accent" />,
        title: 'Competitive Pay',
        description: 'Above-market rates with performance bonuses and paid time off.',
    },
];

const WhyWorkWithUs = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-900 mb-4">
                        Why Join Lingova?
                    </h2>
                    <p className="text-gray-soft max-w-2xl mx-auto">
                        We believe that happy teachers make happy students. That's why we offer benefits designed to help you thrive.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-2xl bg-surface-light border border-gray-100 shadow-card hover:shadow-elevated transition-shadow duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-6">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-2">
                                {benefit.title}
                            </h3>
                            <p className="text-gray-soft text-sm leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyWorkWithUs;
