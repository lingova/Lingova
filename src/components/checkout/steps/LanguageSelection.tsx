'use client'

import React from 'react'
import Image from 'next/image'
import { clsx } from 'clsx'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import TrustBadges from '../TrustBadges'

interface LanguageSelectionProps {
    selectedLanguage: string
    onSelect: (language: string) => void
    onNext: () => void
}

const languages = [
    { id: 'German', name: 'German', flag: '/flags/germany.png', isImage: true },
    { id: 'English', name: 'English', flag: '/flags/uk.png', isImage: true },
    { id: 'Business English', name: 'Business English', flag: '/flags/uk.png', isImage: true },
    { id: 'French', name: 'French', flag: '/flags/france.png', isImage: true },
    { id: 'Spanish', name: 'Spanish', flag: '/flags/spain.png', isImage: true },
]

export default function LanguageSelection({ selectedLanguage, onSelect, onNext }: LanguageSelectionProps) {
    return (
        <div className="flex flex-col h-full">
            <div className="text-center mb-8 md:mb-10">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-3">
                    Which language do you want to learn?
                </h2>
                <p className="text-neutral-500 text-base md:text-lg">Select a language to begin your journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto w-full mb-10">
                {languages.map((lang) => {
                    const isSelected = selectedLanguage === lang.id
                    return (
                        <motion.button
                            key={lang.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onSelect(lang.id)}
                            className={clsx(
                                "flex items-center gap-5 p-4 md:p-5 rounded-2xl border-2 transition-all duration-300 text-left relative overflow-hidden group",
                                isSelected
                                    ? "border-primary-600 bg-primary-50/50 shadow-md ring-1 ring-primary-100"
                                    : "border-gray-100 bg-white hover:border-primary-200 hover:shadow-lg hover:shadow-primary-900/5"
                            )}
                        >
                            {/* Selection Checkmark - Only updated on selection */}
                            <div className={clsx(
                                "absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300",
                                isSelected ? "bg-primary-600 text-white scale-100 opacity-100" : "scale-75 opacity-0"
                            )}>
                                <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </div>

                            <div className={clsx(
                                "relative z-10 w-14 h-14 flex-shrink-0 rounded-full flex items-center justify-center shadow-sm border overflow-hidden transition-all duration-300",
                                isSelected ? "border-primary-200 scale-105" : "border-gray-100 bg-gray-50"
                            )}>
                                {lang.isImage ? (
                                    <Image
                                        src={lang.flag}
                                        alt={lang.name}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <span className="text-3xl" role="img" aria-label={lang.name}>
                                        {lang.flag}
                                    </span>
                                )}
                            </div>

                            <div className="relative z-10 flex-1 pr-8">
                                <span className={clsx(
                                    "block font-bold text-lg md:text-xl font-display transition-colors",
                                    isSelected ? "text-primary-900" : "text-gray-700 group-hover:text-primary-800"
                                )}>
                                    {lang.name}
                                </span>
                            </div>
                        </motion.button>
                    )
                })}
            </div>

            {/* Bottom Actions */}
            <div className="mt-auto pt-6 flex flex-col items-center w-full max-w-md mx-auto">
                <Button
                    onClick={onNext}
                    disabled={!selectedLanguage}
                    className="w-full h-14 text-lg rounded-2xl shadow-xl shadow-primary-900/10 hover:shadow-primary-900/20"
                    variant="primary"
                >
                    <span className="flex items-center gap-2">
                        Continue to Next Step
                        <ArrowRight className="w-5 h-5" />
                    </span>
                </Button>

                <div className="mt-6">
                    <TrustBadges />
                </div>
            </div>
        </div>
    )
}
