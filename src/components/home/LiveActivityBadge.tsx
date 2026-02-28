'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LiveActivityBadge() {
    // Generate an initial random number between 25 and 120
    const [studentCount, setStudentCount] = useState<number>(() => {
        // Initial check to avoid hydration mismatch, though inside useEffect is safer
        if (typeof window !== 'undefined') {
            return Math.floor(Math.random() * (120 - 25 + 1)) + 25
        }
        return 42
    })

    useEffect(() => {
        // Ensure first render hydration matches, then randomize immediately if it was SSR
        setStudentCount(Math.floor(Math.random() * (120 - 25 + 1)) + 25)

        const interval = setInterval(() => {
            setStudentCount(Math.floor(Math.random() * (120 - 25 + 1)) + 25)
        }, 12000) // 12 seconds

        return () => clearInterval(interval)
    }, [])

    return (
        <div
            className="flex items-center gap-3 bg-white rounded-[20px] z-20"
            style={{
                padding: '12px 22px',
                boxShadow: '0px 10px 30px rgba(0,0,0,0.12)',
            }}
        >
            <motion.div
                className="w-[10px] h-[10px] rounded-full bg-[#22C55E]"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.6, 1],
                    boxShadow: [
                        '0px 0px 0px 0px rgba(34, 197, 94, 0.4)',
                        '0px 0px 0px 6px rgba(34, 197, 94, 0.1)',
                        '0px 0px 0px 0px rgba(34, 197, 94, 0.4)'
                    ]
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <div className="font-semibold text-[#0F172A] text-[16px] flex items-center gap-1">
                <AnimatePresence mode="popLayout">
                    <motion.span
                        key={studentCount}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.3 }}
                        className="inline-block"
                    >
                        {studentCount}
                    </motion.span>
                </AnimatePresence>
                <span>Students Learning Now</span>
            </div>
        </div>
    )
}
