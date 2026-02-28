'use client';

import React from 'react';
import { motion } from 'framer-motion';

const CareersHero = () => {
    const scrollToPositions = () => {
        const element = document.getElementById('open-positions');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToTalentPool = () => {
        const element = document.getElementById('talent-pool');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 inset-x-0 h-full w-full bg-gradient-to-b from-primary-50 to-white -z-10" />
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-accent-light/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary-200/20 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-primary-100/50 text-primary-700 text-sm font-medium mb-6 border border-primary-200/50">
                        We are hiring
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-900 mb-6 leading-tight">
                        Join Our Mission to <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent">
                            Connect the World
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-soft max-w-2xl mx-auto mb-10 leading-relaxed">
                        At Lingova, we're building the future of language learning. Join a passionate,
                        global team dedicated to making education accessible, engaging, and effective for everyone.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={scrollToPositions}
                            className="w-full sm:w-auto px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-full shadow-lg shadow-primary-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            View Open Positions
                        </button>
                        <button
                            onClick={scrollToTalentPool}
                            className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-gray-50 text-primary-700 border border-gray-200 font-medium rounded-full shadow-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Send Open Application
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CareersHero;
