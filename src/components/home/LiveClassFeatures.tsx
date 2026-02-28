'use client'

import React from 'react'
import { Video, Award, Settings, Clock, MessageCircle, Zap, Users, Globe } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { motion } from 'framer-motion'

export default function LiveClassFeatures() {
    const { t } = useLanguage()

    const features = [
        {
            icon: MessageCircle,
            title: t('liveClasses.features.interactive.title'),
            description: t('liveClasses.features.interactive.desc'),
            color: 'bg-blue-50 text-blue-600',
            delay: 0
        },
        {
            icon: Award,
            title: t('liveClasses.features.teachers.title'),
            description: t('liveClasses.features.teachers.desc'),
            color: 'bg-purple-50 text-purple-600',
            delay: 0.1
        },
        {
            icon: Settings,
            title: t('liveClasses.features.flexible.title'),
            description: t('liveClasses.features.flexible.desc'),
            color: 'bg-amber-50 text-amber-600',
            delay: 0.2
        }
    ]

    return (
        <section className="py-24 bg-surface-light border-y border-gray-100 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-50/50 rounded-full blur-[100px]" />
                <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] bg-purple-50/50 rounded-full blur-[100px]" />
            </div>

            <div className="container-custom relative z-10">
                <div className="text-center mb-20 max-w-2xl mx-auto">
                    <span className="text-accent font-bold tracking-widest uppercase text-xs mb-3 block">Why Choose Lingova</span>
                    <h2 className="font-display font-bold text-3xl md:text-5xl text-primary-900 mb-6 leading-tight">{t('liveClasses.features.title')}</h2>
                    <p className="text-gray-500 text-lg font-light">Everything you need to master a new language effectively and enjoyably.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: feature.delay }}
                            className="bg-white rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-300 shadow-premium-sm hover:shadow-premium-hover border border-gray-100 group relative overflow-hidden"
                        >
                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                                <feature.icon className="w-7 h-7" strokeWidth={2} />
                            </div>

                            <h3 className="font-bold text-2xl text-primary-900 mb-4 relative z-10">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed relative z-10">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
