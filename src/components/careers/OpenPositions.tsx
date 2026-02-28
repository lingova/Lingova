'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Clock, ArrowRight } from 'lucide-react';

type Job = {
    id: string;
    title: string;
    type: string;
    location: string;
    description: string;
    requirements: string[];
};

const jobs: Job[] = [
    {
        id: '1',
        title: 'Senior English Teacher',
        type: 'Full-time',
        location: 'Remote',
        description: 'We are looking for an experienced English teacher to lead our advanced conversation classes and mentor junior instructors.',
        requirements: ['Native or C2 level English', 'CELTA/TEFL certification', '3+ years online teaching experience'],
    },
    {
        id: '2',
        title: 'French Curriculum Developer',
        type: 'Contract',
        location: 'Remote',
        description: 'Design engaging, real-world scenario based curriculums for our A1-B2 French courses.',
        requirements: ['Native French speaker', 'Experience in curriculum design', 'Creative approach to pedagogy'],
    },
    {
        id: '3',
        title: 'Student Success Manager',
        type: 'Part-time',
        location: 'Remote (Europe/MENA timezones)',
        description: 'Ensure our students achieve their goals by tracking progress and providing personalized support.',
        requirements: ['Excellent communication skills', 'Experience in customer success or education management', 'Bilingual (English/Arabic) is a plus'],
    },
];

const OpenPositions = () => {
    const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

    const toggleJob = (id: string) => {
        setExpandedJobId(expandedJobId === id ? null : id);
    };

    return (
        <section id="open-positions" className="py-20 bg-primary-50">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-900 mb-4">
                        Open Positions
                    </h2>
                    <p className="text-gray-soft">
                        Find the role that fits you best.
                    </p>
                </div>

                <div className="space-y-4">
                    {jobs.map((job) => (
                        <motion.div
                            key={job.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-card border border-gray-100"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <button
                                onClick={() => toggleJob(job.id)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                aria-expanded={expandedJobId === job.id}
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-2">{job.title}</h3>
                                    <div className="flex flex-wrap gap-3 text-sm text-gray-soft">
                                        <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md">
                                            <Clock className="w-3.5 h-3.5" /> {job.type}
                                        </span>
                                        <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md">
                                            <MapPin className="w-3.5 h-3.5" /> {job.location}
                                        </span>
                                    </div>
                                </div>
                                <div className={`transform transition-transform duration-300 ${expandedJobId === job.id ? 'rotate-180' : ''}`}>
                                    <ChevronDown className="w-6 h-6 text-primary-400" />
                                </div>
                            </button>

                            <AnimatePresence>
                                {expandedJobId === job.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 pt-0 border-t border-gray-100">
                                            <p className="text-gray-soft mb-4 mt-4 leading-relaxed">
                                                {job.description}
                                            </p>
                                            <div className="mb-6">
                                                <h4 className="font-semibold text-primary-900 mb-2">Requirements:</h4>
                                                <ul className="list-disc list-inside text-gray-soft space-y-1">
                                                    {job.requirements.map((req, idx) => (
                                                        <li key={idx}>{req}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors">
                                                Apply Now <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OpenPositions;
