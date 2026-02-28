'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Check, ArrowRight, Clock } from 'lucide-react'
import { PlacementTest, Question, TestSection } from '@/data/placement-tests'

interface TestScreenProps {
    testData: PlacementTest
    onComplete: (answers: Record<number, string>) => void
}

export default function TestScreen({ testData, onComplete }: TestScreenProps) {
    const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [answers, setAnswers] = useState<Record<number, string>>({})
    const [timeLeft, setTimeLeft] = useState(600) // 10 minutes total

    // Flatten questions for easy progress tracking
    const allQuestions = testData.sections.flatMap(s => s.questions)
    const totalQuestions = allQuestions.length

    // Calculate current global question index
    const globalCurrentIndex = testData.sections
        .slice(0, currentSectionIndex)
        .reduce((acc, s) => acc + s.questions.length, 0) + currentQuestionIndex

    const currentSection = testData.sections[currentSectionIndex]
    const currentQuestion = currentSection.questions[currentQuestionIndex]

    // Timer logic
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 0) {
                    clearInterval(timer)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    const handleAnswer = (optionId: string) => {
        setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }))

        // Smooth auto-advance delay
        setTimeout(() => {
            handleNext()
        }, 400)
    }

    const handleNext = () => {
        if (currentQuestionIndex < currentSection.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1)
        } else if (currentSectionIndex < testData.sections.length - 1) {
            setCurrentSectionIndex(prev => prev + 1)
            setCurrentQuestionIndex(0)
        } else {
            onComplete(answers)
        }
    }

    const progress = ((globalCurrentIndex + 1) / totalQuestions) * 100

    // Format time mm:ss
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60)
        const s = seconds % 60
        return `${m}:${s < 10 ? '0' : ''}${s}`
    }

    return (
        <div className="w-full max-w-4xl mx-auto">

            {/* HUD: Progress & Timer */}
            <div className="flex items-center justify-between mb-8 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/60">
                <div className="flex items-center gap-4 flex-1">
                    <div className="text-sm font-bold text-primary-900 bg-primary-100 px-3 py-1 rounded-lg">
                        {currentSection.title}
                    </div>
                    <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-accent"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                    <div className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                        {globalCurrentIndex + 1} / {totalQuestions}
                    </div>
                </div>
                <div className="ml-6 flex items-center gap-2 text-primary-700 font-mono font-bold">
                    <Clock className="w-4 h-4 text-accent" />
                    {formatTime(timeLeft)}
                </div>
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden"
                >
                    {/* Decorative background blob */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50" />

                    {/* Reading Text (if applicable) */}
                    {currentSection.readingText && (
                        <div className="mb-8 p-6 bg-blue-50/50 rounded-xl border border-blue-100 text-primary-800 italic leading-relaxed">
                            "{currentSection.readingText}"
                        </div>
                    )}

                    {/* Question Text */}
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-2 leading-tight">
                        {currentQuestion.text}
                    </h3>
                    <p className="text-gray-500 mb-10 text-lg">
                        {currentSection.instruction}
                    </p>

                    {/* Options Grid */}
                    <div className="grid md:grid-cols-2 gap-4">
                        {currentQuestion.options.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => handleAnswer(option.id)}
                                className={`group relative p-6 text-left rounded-xl border-2 transition-all duration-200 
                  ${answers[currentQuestion.id] === option.id
                                        ? 'border-accent bg-accent/5 shadow-md scale-[1.02]'
                                        : 'border-gray-100 bg-gray-50/50 hover:border-accent/40 hover:bg-white hover:shadow-lg'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className={`text-lg font-medium transition-colors ${answers[currentQuestion.id] === option.id ? 'text-accent' : 'text-gray-700'}`}>
                                        {option.text}
                                    </span>
                                    {answers[currentQuestion.id] === option.id && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="bg-accent text-white p-1 rounded-full"
                                        >
                                            <Check className="w-4 h-4" />
                                        </motion.div>
                                    )}
                                </div>
                                <div className="absolute top-4 left-0 w-1 h-8 bg-accent rounded-r-md opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>
                        ))}
                    </div>

                </motion.div>
            </AnimatePresence>

        </div>
    )
}
