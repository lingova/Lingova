'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, CheckCircle, Crown, BarChart3 } from 'lucide-react'

export default function PremiumHeroComposition() {
    return (
        <div className="relative w-full aspect-[3/2] flex items-center justify-center perspective-1000">

            {/* High-Tech Background Ambience */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/4 right-0 w-[400px] h-[300px] bg-blue-400/10 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow" />
                <div className="absolute bottom-1/4 left-0 w-[350px] h-[250px] bg-indigo-500/10 rounded-full blur-[90px] mix-blend-screen" />
            </div>

            {/* Main Container - Floating */}
            <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-full h-full flex items-center justify-center"
            >

                {/* Central Person Image with Rounded Corners - MAXIMIZED RECTANGLE (95%) */}
                <div className="relative z-10 w-[95%] h-[95%] flex items-center justify-center">

                    {/* Image Container with Rounded Corners and Shadow */}
                    <div className="relative rounded-[40px] overflow-hidden shadow-2xl shadow-blue-900/10 border-[4px] border-white w-full h-full">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent mix-blend-overlay z-20" />
                        <Image
                            src="/images/lingova-hero.png"
                            alt="Lingova Professional"
                            width={900}
                            height={600}
                            className="object-cover w-full h-full relative z-10 bg-gradient-to-b from-blue-50 to-white"
                            priority
                        />
                    </div>
                </div>

                {/* Floating 3D Card: C1 Completion (Left) - Small */}
                <motion.div
                    initial={{ opacity: 0, x: -30, rotateY: 10 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="absolute top-0 -left-2 lg:-left-6 bg-white/90 backdrop-blur-xl border border-white/60 p-2.5 rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.1)] flex items-center gap-2.5 min-w-[130px] transform hover:scale-105 transition-transform duration-300 z-30"
                >
                    <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full blur opacity-50" />
                        <div className="relative w-full h-full bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white shadow-inner ring-2 ring-white">
                            <Crown className="w-3.5 h-3.5 fill-white" />
                        </div>
                    </div>
                    <div>
                        <p className="text-[8px] uppercase font-bold text-gray-400 tracking-wider">Level</p>
                        <div className="flex items-center gap-1">
                            <p className="text-xs font-bold text-gray-900 leading-none">C1 Expert</p>
                            <CheckCircle className="w-3 h-3 text-green-500" />
                        </div>
                    </div>
                </motion.div>

            </motion.div>
        </div>
    )
}
