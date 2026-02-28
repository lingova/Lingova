'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Download, Share2, Award, ArrowRight, BookOpen, Calendar, Rocket } from 'lucide-react'

interface ResultsScreenProps {
    score: number
    maxScore: number
    level: string
    recommendation: string
    language: 'english' | 'french' | 'arabic'
}

export default function ResultsScreen({ score, maxScore, level, recommendation, language }: ResultsScreenProps) {
    const isPassing = score > maxScore * 0.4

    const isEnglish = language === 'english'
    // Localization helper
    const t = {
        title: isEnglish ? 'Test Complete!' : 'Test Terminé !',
        subtitle: isEnglish ? 'Here is your certified language level.' : 'Voici votre niveau certifié.',
        scoreLabel: isEnglish ? 'Total Score' : 'Score Total',
        levelLabel: isEnglish ? 'Your CEFR Level' : 'Votre Niveau CECRL',
        desc: isEnglish
            ? `You have achieved a ${level} level. ${recommendation}`
            : `Vous avez atteint le niveau ${level}. ${recommendation}`,
        download: isEnglish ? 'Download Certificate' : 'Télécharger le certificat',
        share: isEnglish ? 'Share Result' : 'Partager',
        start: isEnglish ? 'Start Learning' : 'Commencer à apprendre',
        plan: isEnglish ? 'Your Recommended Plan' : 'Votre plan recommandé'
    }

    return (
        <div className="relative w-full max-w-5xl mx-auto">
            {/* Confetti removed due to install error */}

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100"
            >
                {/* Banner */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-12 text-center relative overflow-hidden text-white">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                    <motion.h2
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-4xl md:text-5xl font-display font-bold mb-4 relative z-10"
                    >
                        {t.title}
                    </motion.h2>
                    <p className="text-blue-100 text-lg relative z-10">{t.subtitle}</p>
                </div>

                <div className="grid md:grid-cols-12 gap-0">

                    {/* Main Score Area */}
                    <div className="md:col-span-7 p-12 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
                        {/* Animated Circle */}
                        <div className="relative mb-10 group">
                            <div className="w-56 h-56 rounded-full border-[12px] border-blue-50 flex items-center justify-center relative">
                                <svg className="absolute inset-0 w-full h-full -rotate-90 text-blue-100" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="8" fill="none" />
                                    <motion.circle
                                        cx="50" cy="50" r="44"
                                        stroke="#2563EB"
                                        strokeWidth="8"
                                        fill="none"
                                        strokeDasharray="276"
                                        strokeDashoffset="276"
                                        animate={{ strokeDashoffset: 276 - (276 * (score / maxScore)) }}
                                        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="flex flex-col items-center z-10">
                                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Level</span>
                                    <span className="text-7xl font-display font-bold text-primary-900">{level}</span>
                                </div>
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                initial={{ scale: 0, rotate: -20 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ delay: 1.5, type: "spring" }}
                                className="absolute -right-4 top-0 bg-yellow-400 text-yellow-900 p-3 rounded-full shadow-lg border-4 border-white"
                            >
                                <Award className="w-8 h-8" />
                            </motion.div>
                        </div>

                        <div className="text-center max-w-md">
                            <div className="text-gray-500 font-medium mb-2">{t.scoreLabel}: <span className="text-primary-900 font-bold">{score}/{maxScore}</span></div>
                            <p className="text-lg text-primary-800 leading-relaxed font-medium">"{t.desc}"</p>
                        </div>

                        <div className="flex gap-4 mt-10">
                            <Button variant="outline" leftIcon={<Download className="w-4 h-4" />}>{t.download}</Button>
                            <Button variant="ghost" leftIcon={<Share2 className="w-4 h-4" />}>{t.share}</Button>
                        </div>
                    </div>

                    {/* Sidebar / Next Steps */}
                    <div className="md:col-span-5 bg-gray-50 p-12 flex flex-col">
                        <h3 className="text-xl font-bold text-primary-900 mb-6 flex items-center gap-2">
                            <Rocket className="w-5 h-5 text-accent" /> {t.plan}
                        </h3>

                        <div className="space-y-6 mb-auto">
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-start">
                                <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><BookOpen className="w-5 h-5" /></div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Recommended Course</h4>
                                    <p className="text-sm text-gray-500 mt-1">{isEnglish ? 'Business English B2' : 'Français des Affaires B2'}</p>
                                </div>
                            </div>

                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-start">
                                <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><Calendar className="w-5 h-5" /></div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Weekly Goal</h4>
                                    <p className="text-sm text-gray-500 mt-1">3 Lessons + 1 Live Class</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <p className="text-sm text-gray-500 mb-4 text-center">Unlock your full potential today.</p>
                            <Button variant="primary" fullWidth size="lg" className="shadow-xl shadow-accent/20">
                                {t.start} <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>

                </div>
            </motion.div>
        </div>
    )
}
