'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { User, Globe, Target, BookOpen } from 'lucide-react'

interface UserInfo {
    name: string
    nativeLanguage: string
    targetLanguage: 'english' | 'french' | 'arabic'
    goal: string
}

interface UserInfoScreenProps {
    targetLanguage: 'english' | 'french' | 'arabic'
    onSubmit: (info: UserInfo) => void
}

export default function UserInfoScreen({ targetLanguage, onSubmit }: UserInfoScreenProps) {
    const [formData, setFormData] = useState({
        name: '',
        nativeLanguage: '',
        goal: ''
    })
    const [error, setError] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.name || !formData.nativeLanguage || !formData.goal) {
            setError('Please fill in all fields to continue.')
            return
        }
        onSubmit({
            ...formData,
            targetLanguage
        })
    }

    const isEnglish = targetLanguage === 'english'
    // Simple check to localize UI for this screen based on test selection
    const t = {
        title: isEnglish ? 'Tell us about yourself' : 'Parlez-nous de vous',
        subtitle: isEnglish ? 'We need a few details to personalize your results.' : 'Nous avons besoin de quelques détails pour personnaliser vos résultats.',
        nameLabel: isEnglish ? 'Full Name' : 'Nom complet',
        namePlaceholder: isEnglish ? 'e.g., Sarah Smith' : 'ex: Jean Dupont',
        nativeLabel: isEnglish ? 'Native Language' : 'Langue maternelle',
        nativePlaceholder: isEnglish ? 'e.g., Spanish' : 'ex: Arabe',
        goalLabel: isEnglish ? 'Main Goal' : 'Objectif principal',
        goalPlaceholder: isEnglish ? 'Select a goal' : 'Sélectionnez un objectif',
        goals: isEnglish
            ? ['Travel', 'Work', 'Study', 'Exams', 'Personal Growth']
            : ['Voyage', 'Travail', 'Études', 'Examens', 'Culture'],
        button: isEnglish ? 'Start Test' : 'Commencer le test'
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-xl mx-auto w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 p-8 md:p-12"
        >
            <div className="text-center mb-8">
                <h2 className="text-3xl font-display font-bold text-primary-900 mb-2">{t.title}</h2>
                <p className="text-gray-500">{t.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name Input */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-primary-700">
                        <User className="w-4 h-4 text-accent" />
                        {t.nameLabel}
                    </label>
                    <input
                        type="text"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all"
                        placeholder={t.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                {/* Native Language Input */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-primary-700">
                        <Globe className="w-4 h-4 text-accent" />
                        {t.nativeLabel}
                    </label>
                    <input
                        type="text"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all"
                        placeholder={t.nativePlaceholder}
                        value={formData.nativeLanguage}
                        onChange={(e) => setFormData({ ...formData, nativeLanguage: e.target.value })}
                    />
                </div>

                {/* Goal Selector */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-primary-700">
                        <Target className="w-4 h-4 text-accent" />
                        {t.goalLabel}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        {t.goals.map((goal) => (
                            <button
                                key={goal}
                                type="button"
                                onClick={() => setFormData({ ...formData, goal })}
                                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${formData.goal === goal
                                        ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-accent/50 hover:bg-gray-50'
                                    }`}
                            >
                                {goal}
                            </button>
                        ))}
                    </div>
                </div>

                {error && (
                    <p className="text-red-500 text-sm text-center font-medium bg-red-50 py-2 rounded-lg">{error}</p>
                )}

                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    size="lg"
                    className="mt-4 text-lg py-4 shadow-xl hover:shadow-2xl shadow-blue-500/20"
                >
                    {t.button}
                </Button>

            </form>
        </motion.div>
    )
}
