'use client'

import React from 'react'
import { Quote, Star } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export default function TestimonialsSection() {
    const { t } = useLanguage()

    const testimonials = [
        {
            quote: "Mes entretiens en anglais sont passés du stress à la fluidité. Les retours étaient précis et bienveillants.",
            author: "Hanan",
            role: t('testimonials.role.professional'),
            image: "https://i.pravatar.cc/100?img=5"
        },
        {
            quote: "Le programme de français m'a préparé pour mon semestre à Paris avec confiance.",
            author: "Omar",
            role: t('testimonials.role.student'),
            image: "https://i.pravatar.cc/100?img=11"
        },
        {
            quote: "Le parcours bac m'a permis d'aborder l'examen avec calme et méthode.",
            author: "Salma",
            role: t('testimonials.role.hsStudent'),
            image: "https://i.pravatar.cc/100?img=1"
        }
    ]

    return (
        <section className="bg-white py-16 md:py-24 border-t border-gray-100 overflow-hidden">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
                    <span className="text-accent font-bold tracking-widest uppercase text-xs mb-3 block">{t('testimonials.label')}</span>
                    <h2 className="font-display font-bold text-3xl md:text-5xl text-primary-900 mb-6 leading-tight">
                        {t('testimonials.title')}
                    </h2>
                    <p className="text-gray-500 text-base md:text-lg">
                        {t('testimonials.subtitle')}
                    </p>
                </div>

                {/* Mobile: Swipeable Carousel | Desktop: Grid */}
                <div className="flex overflow-x-auto gap-4 pb-8 -mx-4 px-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-8 md:pb-0 md:mx-0 md:px-0 scrollbar-hide">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[85vw] md:w-auto snap-center bg-gray-50 rounded-[2rem] p-6 md:p-8 border border-gray-100/50 hover:bg-white hover:shadow-premium-lg transition-all duration-300 group"
                        >
                            <div className="flex gap-1 mb-6">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                                ))}
                            </div>

                            <p className="text-primary-900 text-lg font-medium leading-relaxed mb-8 relative z-10 min-h-[80px]">
                                "{item.quote}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                    <img src={item.image} alt={item.author} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <span className="font-bold text-primary-900 block leading-tight">
                                        {item.author}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">{item.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
