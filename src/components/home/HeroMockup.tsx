'use client'

import React from 'react'
import { motion, Variants } from 'framer-motion'
import { Users, BookOpen, Crown } from 'lucide-react'

export default function HeroMockup() {
    const containerVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
                duration: 0.8,
                ease: "easeOut"
            }
        }
    }

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 50, damping: 15 }
        }
    }

    const floatTransition = {
        duration: 6,
        repeat: Infinity,
        repeatType: "mirror" as const,
        ease: "easeInOut"
    } as const

    return (
        <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center perspective-1000">

            {/* Background blobs (Breathing Animation) */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 rounded-full blur-3xl -z-10"
            />

            {/* Main Container Card */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.02 }}
                className="relative w-full max-w-lg bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-8 shadow-2xl border border-white/60"
                style={{ transformStyle: "preserve-3d" }}
            >

                {/* Language Cards Row */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.05 }} className="bg-white/80 rounded-2xl p-4 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-50">
                        <span className="text-3xl mb-2 block filter drop-shadow-sm">🇬🇧</span>
                        <div className="font-bold text-gray-900">GB</div>
                        <div className="text-xs text-gray-500 font-medium">English</div>
                    </motion.div>
                    <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.05 }} className="bg-white/80 rounded-2xl p-4 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-50">
                        <span className="text-3xl mb-2 block filter drop-shadow-sm">🇫🇷</span>
                        <div className="font-bold text-gray-900">FR</div>
                        <div className="text-xs text-gray-500 font-medium">French</div>
                    </motion.div>
                    <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.05 }} className="bg-white/80 rounded-2xl p-4 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-50">
                        <span className="text-3xl mb-2 block filter drop-shadow-sm">🇸🇦</span>
                        <div className="font-bold text-gray-900">SA</div>
                        <div className="text-xs text-gray-500 font-medium">Arabic</div>
                    </motion.div>
                </div>

                {/* Dark Live Class Card */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.01 }}
                    className="bg-[#0F172A] rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-indigo-500/10"
                >
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                            </span>
                            <span className="text-sm font-medium text-gray-300 tracking-wide">Live Class Now</span>
                        </div>
                        <div className="bg-white/10 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border border-white/5">
                            12 students
                        </div>
                    </div>

                    {/* Class Info */}
                    <div className="mb-6">
                        <h3 className="text-lg font-bold mb-2 tracking-tight">English Conversation Club</h3>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold border border-white/10 shadow-inner">SM</div>
                            <div>
                                <div className="text-sm font-medium text-white">Sarah Mitchell</div>
                                <div className="text-xs text-gray-400">Native Speaker</div>
                            </div>
                        </div>
                    </div>

                    {/* Progress/Visual lines (Animated) */}
                    <div className="flex gap-1 mt-2 opacity-30 h-8 items-end">
                        {[...Array(16)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ height: [8, 24, 12, 32, 16, 8] }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    repeatType: "mirror",
                                    delay: i * 0.1,
                                    ease: "linear"
                                }}
                                className="w-1 bg-white rounded-full"
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Floating "50+ Teachers" Card */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0, y: [-5, 5, -5] }}
                    transition={{ ...floatTransition, delay: 0.5 }}
                    whileHover={{ scale: 1.1, rotate: -2 }}
                    className="absolute -top-6 -right-6 md:-right-12 bg-white rounded-2xl p-4 shadow-xl shadow-blue-500/10 border border-gray-100 flex items-center gap-4 z-20 cursor-pointer"
                >
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="font-bold text-gray-900 text-lg">50+</div>
                        <div className="text-xs text-gray-500 font-medium">Expert Teachers</div>
                    </div>
                </motion.div>

                {/* Floating "100+ Lessons" Card */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0, y: [5, -5, 5] }}
                    transition={{ ...floatTransition, delay: 1 }}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    className="absolute -bottom-6 -left-6 md:-left-12 bg-white rounded-2xl p-4 shadow-xl shadow-green-500/10 border border-gray-100 flex items-center gap-4 z-20 cursor-pointer"
                >
                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                        <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="font-bold text-gray-900 text-lg">100+</div>
                        <div className="text-xs text-gray-500 font-medium">Course Lessons</div>
                    </div>
                </motion.div>

                {/* Side Floating Icon (Globe) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    whileHover={{ rotate: 180 }}
                    className="absolute top-1/2 -left-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-400 hidden md:flex cursor-pointer"
                >
                    <Crown className="w-6 h-6" />
                </motion.div>

            </motion.div>
        </div>
    )
}
