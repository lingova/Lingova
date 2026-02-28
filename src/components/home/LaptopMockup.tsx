'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe } from 'lucide-react'
import Image from 'next/image'

const SCREEN_CONTENT = [
    { id: 1, title: 'Spanish for Business', image: '/images/courses/spanish-business.jpg', color: 'bg-orange-500' },
    { id: 2, title: 'French Conversation', image: '/images/courses/french-conversation.jpg', color: 'bg-blue-500' },
    { id: 3, title: 'Mandarin Essentials', image: '/images/courses/mandarin-essentials.jpg', color: 'bg-red-500' },
    { id: 4, title: 'German for Travel', image: '/images/courses/german-travel.jpg', color: 'bg-yellow-500' },
]

const ORBIT_ICONS = [
    { icon: '🇬🇧', label: 'English', radius: 180, duration: 25, delay: 0 },
    { icon: '🇫🇷', label: 'French', radius: 220, duration: 30, delay: 2 },
    { icon: '🇪🇸', label: 'Spanish', radius: 190, duration: 28, delay: 5 },
    { icon: '🇨🇳', label: 'Mandarin', radius: 210, duration: 35, delay: 8 },
    { icon: '🇯🇵', label: 'Japanese', radius: 230, duration: 32, delay: 10 },
    { icon: '🕌', label: 'Arabic', radius: 200, duration: 22, delay: 12 },
]

export default function LaptopMockup() {
    const [currentScreen, setCurrentScreen] = useState(0)

    // Carousel timer
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentScreen((prev) => (prev + 1) % SCREEN_CONTENT.length)
        }, 3000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="relative w-full max-w-[800px] aspect-[16/10] mx-auto flex items-center justify-center perspective-1000">

            {/* Background Glow */}
            <motion.div
                animate={{
                    opacity: [0.4, 0.6, 0.4],
                    scale: [0.9, 1.05, 0.9],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-blue-400/20 rounded-full blur-[100px] -z-10"
            />

            {/* Orbiting Icons Container - Centered on Laptop */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                {ORBIT_ICONS.map((item, index) => (
                    <OrbitItem key={index} {...item} />
                ))}
                {/* Globe is separate or central? Requested as orbiting */}
                <OrbitItem icon="🌐" label="Global" radius={240} duration={40} delay={15} />
            </div>

            {/* Laptop Structure */}
            <motion.div
                initial={{ y: 50, opacity: 0, rotateX: 10 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10 w-[80%] max-w-[600px] origin-bottom transform-style-3d"
            >
                {/* Lid (Screen) */}
                <div className="relative bg-[#1a1a1a] rounded-t-2xl p-2 pb-0 shadow-2xl border-t border-x border-[#333]">
                    {/* Camera */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#444] z-20" />

                    {/* Screen Bezel -> Content */}
                    <div className="bg-black rounded-t-lg overflow-hidden relative aspect-[16/10] w-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentScreen}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                                className="absolute inset-0 bg-gray-900 flex items-center justify-center"
                            >
                                {/* Mock Content */}
                                <div className="w-full h-full relative">
                                    <div className={`absolute inset-0 border-b-4 ${SCREEN_CONTENT[currentScreen].color.replace('bg-', 'border-')}`} />
                                    {/* Using a placeholder gradient if image fails/is missing, but structure assumes images */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center text-white p-8 text-center">
                                        <div className={`w-20 h-20 rounded-2xl mb-4 ${SCREEN_CONTENT[currentScreen].color} flex items-center justify-center text-4xl shadow-lg`}>
                                            {/* Initials */}
                                            {SCREEN_CONTENT[currentScreen].title.substring(0, 1)}
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">{SCREEN_CONTENT[currentScreen].title}</h3>
                                        <div className="flex gap-2 justify-center opacity-70 text-sm">
                                            <span>12 Lessons</span> • <span>Intermediate</span>
                                        </div>

                                        {/* Fake UI Elements */}
                                        <div className="absolute bottom-4 left-4 right-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-white/20 w-2/3" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Screen Glare/Reflection */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
                    </div>
                </div>

                {/* Base (Keyboard Area) */}
                <div className="relative bg-[#222] h-4 md:h-6 rounded-b-xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border-t border-[#333]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-2 bg-[#1a1a1a] rounded-b-md" /> {/* Trackpad Notch */}
                </div>

            </motion.div>

        </div>
    )
}

function OrbitItem({ icon, label, radius, duration, delay }: { icon: string, label: string, radius: number, duration: number, delay: number }) {
    return (
        <motion.div
            className="absolute"
            animate={{ rotate: 360 }}
            transition={{ duration, repeat: Infinity, ease: "linear", delay: -delay }} // Negative delay to start at different positions
            style={{ width: radius * 2, height: radius * 2 }}
        >
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg border border-white/40 cursor-pointer"
                whileHover={{ scale: 1.2, zIndex: 50 }}
                style={{ rotate: 0 }} // Keep icon upright? No, parent rotates. Need to counter-rotate.
            >
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration, repeat: Infinity, ease: "linear", delay: -delay }}
                    className="flex flex-col items-center"
                >
                    <span className="text-2xl filter drop-shadow-sm leading-none">{icon}</span>
                    {/* <span className="text-[10px] font-bold text-gray-600 mt-1">{label}</span> */}
                </motion.div>
            </motion.div>
        </motion.div>
    )
}
