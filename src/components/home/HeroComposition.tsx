'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Globe } from 'lucide-react'
import ProductMockup from './ProductMockup'

export default function HeroComposition() {
    return (
        <div className="relative w-full max-w-[850px] aspect-[16/10] mx-auto">

            {/* Main Card Container */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full bg-gradient-to-br from-[#E3F2FD] to-[#F3F4F6] rounded-[40px] overflow-hidden border border-white/60 shadow-2xl shadow-blue-900/5"
            >

                {/* Background Decorations (Abstract Shapes) */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-500/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

                {/* Circular Rings CSS */}
                <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] border-[40px] border-white/20 rounded-full mix-blend-overlay" />
                <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] border-[30px] border-white/30 rounded-full mix-blend-overlay" />

                {/* Floating Badge: Reserved Seats */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, type: 'spring' }}
                    className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-premium border border-white z-30 flex items-center gap-4 min-w-[220px]"
                >
                    <div className="w-10 h-10 rounded-full bg-[#4F6DF5] text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <div className="w-5 h-4 border-2 border-white rounded-sm" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">RESERVED SEATS</span>
                        <span className="text-xl font-black text-[#0B1F3A] leading-none">85%</span>
                    </div>
                </motion.div>

                {/* Floating Badge: Global (Globe Icon) */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7, type: 'spring' }}
                    className="absolute top-24 left-8 md:left-12 z-20"
                >
                    <div className="relative">
                        <Globe className="w-20 h-20 text-blue-600 drop-shadow-xl" strokeWidth={1.5} />
                        <div className="absolute -bottom-2 -right-2 bg-white px-2 py-1 rounded-lg text-xs font-bold shadow-md text-blue-900">
                            Online
                        </div>
                    </div>
                </motion.div>

                {/* Laptop Mockup (Positioned Left-Center) */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="absolute bottom-0 left-4 md:left-8 w-[70%] z-10"
                >
                    <div className="relative rounded-t-xl shadow-2xl bg-white border-t border-x border-gray-200 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500 origin-bottom">
                        <ProductMockup />
                    </div>
                </motion.div>

                {/* Person Image (Positioned Right, Overlapping) */}
                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="absolute bottom-0 right-0 w-[45%] h-[90%] z-20 flex items-end justify-end"
                >
                    <Image
                        src="/images/lingova-hero.png"
                        alt="Lingova Professional"
                        width={500}
                        height={700}
                        className="object-contain object-bottom drop-shadow-2xl"
                        priority
                    />
                </motion.div>

            </motion.div>
        </div>
    )
}
