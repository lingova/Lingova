'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Trophy, Globe, Verified, ArrowRight } from 'lucide-react'

interface WelcomeScreenProps {
    onStart: (language: 'english' | 'french' | 'arabic') => void
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-3xl mx-auto px-4">

            {/* Badge */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 bg-blue-50 text-accent px-4 py-2 rounded-full mb-8 border border-blue-100 shadow-sm"
            >
                <Verified className="w-4 h-4 text-accent fill-current" />
                <span className="text-xs font-bold tracking-wider uppercase">Trusted by 50,000+ Learners</span>
            </motion.div>

            {/* Helper Icon for Visuals */}
            {/* Helper Icon for Visuals */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                    scale: 1,
                    opacity: 1,
                    y: [0, -10, 0]
                }}
                transition={{
                    duration: 0.5, // Enter duration
                    y: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                    }
                }}
                className="mb-8"
            >
                <Image
                    src="/images/test.png"
                    alt="Placement Test"
                    width={128}
                    height={128}
                    className="w-32 h-32 object-contain drop-shadow-xl"
                />
            </motion.div>

            {/* Titles */}
            <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="font-display font-bold text-3xl md:text-4xl text-primary-900 mb-4"
            >
                Lingova Placement Test
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-base md:text-lg text-gray-500 mb-8 font-light max-w-lg mx-auto leading-relaxed"
            >
                Discover Your True Level in 10 Minutes. Accurate, certified, and free.
            </motion.p>

            {/* Language Selection Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="grid md:grid-cols-2 gap-3 w-full max-w-[400px]"
            >
                <Button
                    onClick={() => onStart('english')}
                    variant="primary"
                    size="lg"
                    className="w-full py-4 shadow-lg shadow-blue-500/20 group hover:scale-[1.02] transition-transform"
                >
                    <span className="flex flex-col items-center">
                        <span className="text-xs font-medium opacity-80 mb-0.5">Test My</span>
                        <span className="text-xl font-bold flex items-center gap-2">
                            <Image
                                src="/images/uk-flag.png"
                                alt="UK"
                                width={24}
                                height={24}
                                className="w-6 h-6 object-cover rounded-full"
                            />
                            English <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -mr-4 group-hover:mr-0" />
                        </span>
                    </span>
                </Button>

                <Button
                    onClick={() => onStart('french')}
                    variant="outline"
                    size="lg"
                    className="w-full py-4 bg-white/80 hover:bg-white border-2 hover:border-accent/40 group hover:scale-[1.02] transition-transform"
                >
                    <span className="flex flex-col items-center">
                        <span className="text-xs font-medium text-gray-500 mb-0.5">Tester Mon</span>
                        <span className="text-xl font-bold text-primary-800 flex items-center gap-2">
                            <Image
                                src="/images/fr-flag.png"
                                alt="France"
                                width={24}
                                height={24}
                                className="w-6 h-6 object-cover rounded-full"
                            />
                            Français <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -mr-4 group-hover:mr-0" />
                        </span>
                    </span>
                </Button>
            </motion.div>

        </div>
    )
}
