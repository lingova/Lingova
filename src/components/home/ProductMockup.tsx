'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Video, Users, Mic, MoreVertical, PhoneOff, Monitor, Settings } from 'lucide-react'
import Image from 'next/image'

export default function ProductMockup() {
    return (
        <div className="relative w-full max-w-[650px] aspect-[4/3] mx-auto perspective-1000">

            {/* Dynamic Background Glow */}
            <motion.div
                className="absolute inset-0 bg-accent/30 rounded-full blur-[100px] -z-10"
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                    scale: [0.8, 1.1, 0.8]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* 3D Container */}
            <motion.div
                className="relative w-full h-full preserve-3d"
                initial={{ rotateX: 10, rotateY: -10, y: 50, opacity: 0 }}
                animate={{ rotateX: 5, rotateY: -5, y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                style={{ transformStyle: 'preserve-3d' }}
            >

                {/* Main Interface Panel (Glassmorphism) */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">

                    {/* Header */}
                    <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-white/5">
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            </div>
                            <div className="h-6 w-px bg-white/10 mx-2" />
                            <span className="text-xs font-medium text-gray-400">Lingova Classroom</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="px-2 py-0.5 rounded bg-red-500/20 border border-red-500/30 flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Live</span>
                            </div>
                            <Settings className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    {/* Main Video Area */}
                    <div className="flex-grow p-4 grid grid-cols-4 gap-4">
                        {/* Teacher Feed */}
                        <div className="col-span-3 bg-black rounded-xl relative overflow-hidden group border border-white/5">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                            <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                                <span className="text-white font-medium text-sm">Sarah Mitchell</span>
                                <span className="px-1.5 py-0.5 rounded bg-accent text-[10px] font-bold text-white uppercase">Teacher</span>
                            </div>
                            {/* Simulated Video Content */}
                            <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform">
                                    <span className="text-4xl">👩‍🏫</span>
                                </div>
                            </div>
                            {/* Floating Elements on Video */}
                            <motion.div
                                className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10"
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 1 }}
                            >
                                <p className="text-xs text-primary-200">Speaking Practice</p>
                            </motion.div>
                        </div>

                        {/* Sidebar / Chat */}
                        <div className="col-span-1 flex flex-col gap-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex-1 bg-gray-800/50 rounded-lg border border-white/5 relative overflow-hidden">
                                    <div className="absolute bottom-1 left-2 text-[10px] text-gray-400">Student {i}</div>
                                    <div className="w-full h-full flex items-center justify-center text-xl opacity-50">
                                        {['👨‍💻', '👩‍🎨', '🧔'][i - 1]}
                                    </div>
                                    <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-green-500" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="h-16 border-t border-white/5 bg-gray-900/50 flex items-center justify-center gap-4 px-6 md:gap-6">
                        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"><Mic className="w-5 h-5" /></button>
                        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"><Video className="w-5 h-5" /></button>
                        <button className="px-6 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white font-medium text-sm shadow-lg shadow-red-500/20 transition-all">End Class</button>
                        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"><Monitor className="w-5 h-5" /></button>
                        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors relative">
                            <MessageCircle className="w-5 h-5" />
                            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent rounded-full border border-gray-900" />
                        </button>
                    </div>
                </div>

                {/* Floating Elements (Badges/Status) */}
                <motion.div
                    className="absolute -right-8 top-20 bg-white rounded-xl shadow-xl p-4 w-48 z-20 border border-gray-100 hidden md:block"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.8, type: "spring" }}
                    style={{ transform: 'translateZ(50px)' }}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <Users className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Attendance</p>
                            <p className="text-lg font-bold text-gray-900">98%</p>
                        </div>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full rounded-full w-[98%]" />
                    </div>
                </motion.div>

                <motion.div
                    className="absolute -left-12 bottom-32 bg-white/90 backdrop-blur-xl rounded-xl shadow-glass p-4 z-20 border border-white/40 hidden md:block"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                    style={{ transform: 'translateZ(80px)' }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-accent/30">
                            A+
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900">Lesson Complete</p>
                            <p className="text-xs text-gray-500">+150 XP Earned</p>
                        </div>
                    </div>
                </motion.div>



            </motion.div>
        </div>
    )
}
