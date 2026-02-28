'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import { Button } from '@/components/ui/Button'
import {
    BrainCircuit,
    BookOpen,
    Users,
    Globe,
    CheckCircle2,
    Sparkles,
    Target,
    BarChart3,
    Clock,
    Award,
    HelpCircle,
    ChevronDown,
    ChevronUp
} from 'lucide-react'

export default function MethodologyContent() {
    const { t } = useLanguage()

    const steps = [
        {
            icon: Target,
            title: t('methodology.step1.title'),
            desc: t('methodology.step1.desc'),
            color: 'bg-blue-50 text-blue-600'
        },
        {
            icon: BookOpen,
            title: t('methodology.step2.title'),
            desc: t('methodology.step2.desc'),
            color: 'bg-emerald-50 text-emerald-600'
        },
        {
            icon: Users,
            title: t('methodology.step3.title'),
            desc: t('methodology.step3.desc'),
            color: 'bg-violet-50 text-violet-600'
        },
        {
            icon: Globe,
            title: t('methodology.step4.title'),
            desc: t('methodology.step4.desc'),
            color: 'bg-orange-50 text-orange-600'
        }
    ]

    const faqs = [
        { q: t('methodology.faq.q1'), a: t('methodology.faq.a1') },
        { q: t('methodology.faq.q2'), a: t('methodology.faq.a2') },
        { q: t('methodology.faq.q3'), a: t('methodology.faq.a3') },
        { q: t('methodology.faq.q4'), a: t('methodology.faq.a4') }
    ]

    return (
        <div className="min-h-screen bg-slate-50/50 font-sans">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-white">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 via-transparent to-transparent pointer-events-none" />
                <div className="container-custom relative z-10 text-center max-w-4xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-100">
                            {t('methodology.prebadge')}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[#0F2548] mb-6 leading-tight">
                            {t('methodology.hero.title')}
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
                            {t('methodology.hero.subtitle')}
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 font-medium">
                            <span className="flex items-center gap-1.5">
                                <Award className="w-4 h-4 text-emerald-500" />
                                CEFR-aligned
                            </span>
                            <span className="w-1 h-1 rounded-full bg-slate-300 hidden md:block" />
                            <span className="flex items-center gap-1.5">
                                <BarChart3 className="w-4 h-4 text-blue-500" />
                                Data-driven progress
                            </span>
                            <span className="w-1 h-1 rounded-full bg-slate-300 hidden md:block" />
                            <span className="flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-violet-500" />
                                Small-group practice
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Steps Grid */}
            <section className="py-20 bg-white">
                <div className="container-custom px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="bg-white rounded-3xl p-8 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)] border border-slate-100 hover:shadow-[0_10px_40px_-12px_rgba(0,0,0,0.12)] hover:scale-[1.02] transition-all duration-300 group cursor-default"
                            >
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${step.color} group-hover:scale-110 transition-transform duration-300 ring-4 ring-white`}>
                                    <step.icon className="w-7 h-7" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-[#0F2548] mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Hybrid Model Section */}
            <section className="py-24 bg-slate-50 overflow-hidden">
                <div className="container-custom px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="order-2 lg:order-1"
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#0F2548] mb-6">
                                {t('methodology.hybrid.title')}
                            </h2>
                            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                                {t('methodology.hybrid.desc')}
                            </p>

                            {/* Evidence / Data Block */}
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-8">
                                <h4 className="font-bold text-[#0F2548] mb-4 flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5 text-blue-600" />
                                    {t('methodology.evidence.title')}
                                </h4>
                                <ul className="space-y-3">
                                    {[
                                        t('methodology.evidence.point1'),
                                        t('methodology.evidence.point2'),
                                        t('methodology.evidence.point3')
                                    ].map((point, i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        {/* Visual Image/Illustration */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="order-1 lg:order-2"
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#0F2548] aspect-[4/3] flex items-center justify-center p-8">
                                <Image
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                                    alt="Teacher and student in a video lesson"
                                    fill
                                    className="object-cover opacity-20 mix-blend-overlay"
                                />
                                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-md">
                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center transform hover:-translate-y-1 transition-transform">
                                        <BrainCircuit className="w-10 h-10 text-blue-300 mx-auto mb-3" />
                                        <div className="text-white font-bold mb-1">Adaptive AI</div>
                                        <div className="text-blue-100 text-xs">Instant Feedback</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center transform hover:-translate-y-1 transition-transform md:mt-8">
                                        <Users className="w-10 h-10 text-emerald-300 mx-auto mb-3" />
                                        <div className="text-white font-bold mb-1">Human Teachers</div>
                                        <div className="text-blue-100 text-xs">Cultural Context</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-white">
                <div className="container-custom max-w-3xl mx-auto px-4">
                    <h2 className="text-2xl font-bold text-[#0F2548] mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((item, i) => (
                            <div key={i} className="border border-slate-200 rounded-xl p-6 bg-slate-50/30">
                                <h3 className="font-bold text-[#0F2548] mb-2 flex items-center gap-2">
                                    <HelpCircle className="w-4 h-4 text-blue-500" />
                                    {item.q}
                                </h3>
                                <p className="text-slate-600 text-sm ml-6">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-[#0F2548] text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[100px]" />
                </div>

                <div className="container-custom relative z-10 px-4">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                        {t('cta.title')}
                    </h2>
                    <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                        {t('cta.subtitle')}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/placement-test">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto min-w-[200px] shadow-lg shadow-blue-900/50 bg-white text-[#0F2548] hover:bg-blue-50 hover:text-blue-900"
                            >
                                {t('methodology.cta.primary')}
                            </Button>
                        </Link>
                        <Link href="/courses">
                            <Button
                                variant="ghost"
                                size="lg"
                                className="w-full sm:w-auto text-blue-200 hover:text-white hover:bg-white/10"
                            >
                                {t('methodology.cta.secondary')}
                            </Button>
                        </Link>
                    </div>
                    <p className="mt-6 text-sm text-blue-300/80">
                        {t('methodology.cta.micro')}
                    </p>
                </div>
            </section>
        </div>
    )
}
