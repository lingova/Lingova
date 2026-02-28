'use client'

import React from 'react'
import { useLanguage } from '@/context/LanguageContext'

export default function StatsSection() {
    const { t } = useLanguage()
    const stats = [
        {
            value: '98%',
            description: t('stats.confidence'),
            subtext: null
        },
        {
            value: '45+',
            description: t('stats.tutors'),
            subtext: null
        },
        {
            value: '30',
            description: t('stats.countries'),
            subtext: null
        }
    ]

    return (
        <section className="bg-surface-light/90 py-12 md:py-20">
            <div className="container-custom">
                <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 border border-primary-50 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="font-display font-bold text-5xl text-primary-900 mb-4 tracking-tight">
                                {stat.value}
                            </div>
                            <p className="text-primary-700 text-lg font-medium leading-relaxed mb-1">
                                {stat.description}
                            </p>
                            {/* Optional English subtitle for context if main text is French as per screenshot */}
                            <p className="text-primary-400 text-sm font-light">
                                {stat.subtext}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
