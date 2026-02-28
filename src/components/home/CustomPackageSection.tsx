
'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Calendar, Video, Clock, CheckCircle, Zap } from 'lucide-react'
import { clsx } from 'clsx'

import { useRouter } from 'next/navigation'

export default function CustomPackageSection() {
    const { t } = useLanguage()
    const router = useRouter()
    const [duration, setDuration] = useState<3 | 6 | 12>(3)
    const [sessionsPerWeek, setSessionsPerWeek] = useState<2 | 4>(2)
    const [isVipOpen, setIsVipOpen] = useState(false)

    // Pricing Logic
    const getPrice = () => {
        let basePrice = 0
        // Base monthly rates to hit target of 900 MAD for 3 months (300/mo)
        if (sessionsPerWeek === 2) basePrice = 300
        if (sessionsPerWeek === 4) basePrice = 550

        // Total Calculation
        let total = basePrice * duration

        // Apply Discounts
        // For the demo, we want 3 months to show 900 exactly (300*3) with NO extra discount applied to that base
        // But if user wants "40% OFF" visible, maybe the base price was higher?
        // Let's just return the net logic to match exactly 900 for 3 months.

        if (duration === 6) total = total * 0.90
        if (duration === 12) total = total * 0.80

        return Math.round(total)
    }

    const getDiscountLabel = () => {
        // Hardcoded to match request for now, or dynamic
        return '40% OFF'
    }

    return (
        <section id="pricing" className="py-12 md:py-16 bg-white/90 relative overflow-hidden">


            <div className="container-custom py-8">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-accent text-xs font-bold mb-4">
                        <Zap className="w-3.5 h-3.5 fill-current rtl:flip" />
                        <span className="uppercase tracking-wide">{t('customPackage.tag')}</span>
                    </div>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-900 mb-3">
                        {t('customPackage.title')} <br className="hidden md:block" />
                        <span className="text-primary-600">{t('customPackage.title.highlight')}</span>
                    </h2>
                    <p className="text-base text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                        {t('customPackage.subtitle')}
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start max-w-5xl mx-auto mb-16">

                    {/* LEFT COLUMN: Selections */}
                    <div className="lg:col-span-7 space-y-5">

                        {/* Duration Section */}
                        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary-600">
                                    <Calendar className="w-4 h-4" />
                                </div>
                                <h3 className="font-bold text-primary-900 text-base">{t('pricing.custom.duration')}</h3>
                            </div>

                            <div className="space-y-3">
                                {[3, 6, 12].map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => setDuration(m as 3 | 6 | 12)}
                                        className={clsx(
                                            "w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-300 group relative overflow-hidden",
                                            duration === m
                                                ? "border-primary-600 bg-primary-50/50 text-primary-900 shadow-md transform scale-[1.01]"
                                                : "border-gray-100 bg-white text-gray-500 hover:border-primary-200 hover:bg-gray-50"
                                        )}
                                    >
                                        <div className="flex items-center gap-3 relative z-10">
                                            <div className={clsx(
                                                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                                                duration === m ? "border-primary-600 bg-primary-600" : "border-gray-300 bg-transparent"
                                            )}>
                                                {duration === m && <div className="w-2 h-2 rounded-full bg-white" />}
                                            </div>
                                            <span className="font-bold text-base">
                                                (x{m}) {t('pricing.custom.month')}
                                            </span>
                                        </div>

                                        {m === 6 && (
                                            <span className="bg-teal-400 text-primary-900 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide transform group-hover:scale-105 transition-transform">
                                                {t('pricing.custom.mostPopular')}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sessions Section */}
                        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary-600">
                                    <Video className="w-4 h-4" />
                                </div>
                                <h3 className="font-bold text-primary-900 text-base">{t('pricing.custom.sessions')}</h3>
                            </div>

                            <div className="space-y-3">
                                {[2, 4].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setSessionsPerWeek(s as 2 | 4)}
                                        className={clsx(
                                            "w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-300 relative overflow-hidden",
                                            sessionsPerWeek === s
                                                ? "border-primary-600 bg-primary-50/50 text-primary-900 shadow-md transform scale-[1.01]"
                                                : "border-gray-100 bg-white text-gray-500 hover:border-primary-200 hover:bg-gray-50"
                                        )}
                                    >
                                        <div className="flex items-center gap-3 relative z-10">
                                            <div className={clsx(
                                                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                                                sessionsPerWeek === s ? "border-primary-600 bg-primary-600" : "border-gray-300 bg-transparent"
                                            )}>
                                                {sessionsPerWeek === s && <div className="w-2 h-2 rounded-full bg-white" />}
                                            </div>
                                            <span className="font-bold text-base">
                                                (x{s}) {t('pricing.custom.sessionsUnit')}
                                            </span>
                                        </div>

                                        {s === 2 && (
                                            <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                                                {t('pricing.custom.mostPopular')}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN: Summary Card */}
                    <div className="lg:col-span-5 sticky top-20">
                        <motion.div
                            layout
                            className="bg-primary-900 text-white rounded-[2rem] p-6 shadow-2xl relative overflow-hidden"
                        >
                            {/* Background Decor */}
                            <div className="absolute top-0 end-0 w-48 h-48 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 start-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-white text-lg font-bold">{t('pricing.custom.totalPrice')}</span>
                                    <motion.span
                                        className="text-teal-400 font-bold text-lg"
                                    >
                                        {getDiscountLabel()}
                                    </motion.span>
                                </div>

                                <div className="flex items-baseline gap-2 mb-6 border-b border-primary-700 pb-6">
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={getPrice()}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="font-display font-bold text-5xl"
                                        >
                                            {getPrice()}
                                        </motion.span>
                                    </AnimatePresence>
                                    <span className="text-white mb-1 block font-mono text-xl mr-2">MAD</span>
                                    <span className="text-white/60 mb-1 block font-mono text-2xl">/ ${Math.round(getPrice() / 10)}</span>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-none flex items-center justify-center text-teal-400">
                                            <Calendar className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-base text-white">
                                                {t('pricing.custom.programFor').replace('Program for', '')} {t('pricing.custom.programFor')} x{duration} {t('pricing.custom.month')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-none flex items-center justify-center text-teal-400">
                                            <Video className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-base text-white">{sessionsPerWeek} {t('pricing.custom.perWeek')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-none flex items-center justify-center text-teal-400">
                                            <Clock className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-base text-white">{t('pricing.custom.sessionLength')}</p>
                                        </div>
                                    </div>
                                </div>

                                <Link href="/payment?package=custom-3m-2s" className="w-full">
                                    <Button
                                        as="div"
                                        variant="primary"
                                        fullWidth
                                        size="lg"
                                        className="bg-teal-500 hover:bg-teal-400 text-white font-bold text-base py-3 rounded-xl shadow-xl shadow-teal-500/20 hover:shadow-2xl hover:scale-[1.02] transition-all"
                                    >
                                        {t('customPackage.startNow')}
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                </div>

                {/* VIP Trigger Button */}
                <div className="flex justify-center">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsVipOpen(true)}
                        className="relative group bg-blue-700/5 hover:bg-blue-700/10 rounded-2xl p-2 transition-colors duration-300 w-full max-w-md mx-auto"
                    >
                        <div className="bg-blue-700 rounded-xl px-2 py-3 flex items-center justify-between shadow-lg shadow-blue-900/20 relative overflow-hidden">
                            {/* Inner white pill */}
                            <div className="bg-white rounded-lg px-4 py-2 flex items-center gap-3 shadow-sm relative z-10 flex-1 mr-4">
                                <div className="flex flex-col items-center justify-center">
                                    <div className="text-amber-400 mb-0.5">
                                        <svg width="24" height="20" viewBox="0 0 24 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M2 18H22V20H2V18ZM2 15C2 15 4 8 4 8L9 11L12 2L15 11L20 8C20 8 22 15 22 15H2Z" />
                                        </svg>
                                    </div>
                                    <span className="text-amber-500 font-black text-xs uppercase tracking-wider">VIP</span>
                                </div>
                                <div className="h-8 w-px bg-slate-200 mx-1"></div>
                                <span className="text-amber-500 font-extrabold text-xl tracking-tight">{t('customPackage.vip.trigger.title')}</span>
                            </div>

                            <span className="text-white font-bold text-lg pr-4 relative z-10">{t('customPackage.vip.trigger.subtitle')}</span>

                            {/* Background Shine */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                        </div>
                    </motion.button>
                </div>


                {/* VIP Modal Overlay */}
                <AnimatePresence>
                    {isVipOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsVipOpen(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-md bg-gradient-to-br from-[#0f2e3a] to-[#041a24] rounded-3xl p-8 relative shadow-2xl overflow-hidden border border-white/10"
                            >
                                {/* Close Button */}
                                <button
                                    onClick={() => setIsVipOpen(false)}
                                    className="absolute top-4 end-4 text-white/50 hover:text-white transition-colors"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>

                                {/* Header */}
                                <div className="mb-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-white font-bold text-2xl mb-1">{t('customPackage.vip.modal.title')}</h3>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-white font-display font-bold text-5xl">250</span>
                                                <span className="text-white/80 font-medium text-lg">MAD / $25 / 1h</span>
                                            </div>
                                        </div>
                                        <span className="text-teal-400 font-bold text-xl">20% OFF</span>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="h-px w-full bg-white/20 mb-6"></div>

                                {/* Trial Offer */}
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-white/90 font-medium text-base">{t('customPackage.vip.modal.trial')}</span>
                                    <span className="text-white font-extrabold text-lg">{t('customPackage.vip.modal.free')}</span>
                                </div>

                                {/* Divider */}
                                <div className="h-px w-full bg-white/20 mb-8"></div>

                                {/* Features List */}
                                <div className="space-y-5 mb-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-6 h-6 flex-shrink-0 text-white">
                                            <Clock className="w-6 h-6" />
                                        </div>
                                        <span className="text-white font-medium text-lg">{t('customPackage.vip.feature.flexibility')}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-6 h-6 flex-shrink-0 text-white">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                                                <path d="M12 19L19 12L22 15L15 22L12 19Z" />
                                                <path d="M18 13L16.5 14.5L2 2L13 13H18Z" />
                                                <path d="M2 2L9.5 9.5" />
                                            </svg>
                                        </div>
                                        <span className="text-white font-medium text-lg">{t('customPackage.vip.feature.personalized')}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-6 h-6 flex-shrink-0 text-white">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                                                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" />
                                                <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" />
                                                <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" />
                                                <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" />
                                            </svg>
                                        </div>
                                        <span className="text-white font-medium text-lg">{t('customPackage.vip.feature.tracking')}</span>
                                    </div>
                                </div>

                                {/* CTA Button */}
                                <Button
                                    as="div"
                                    onClick={() => router.push('/payment?package=custom-3m-2s')}
                                    className="w-full bg-amber-500 hover:bg-amber-400 text-[#0f2e3a] font-bold text-lg py-4 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
                                >
                                    {t('customPackage.vip.cta')}
                                </Button>

                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    )
}
