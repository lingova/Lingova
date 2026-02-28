'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, User, Calendar, CreditCard, Wrench, Users, Settings, Mail, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

// Types for FAQ
interface FAQ {
    id: string
    qKey: string
    aKey: string
}

// Categories Data
const categories = [
    { id: 'gettingStarted', icon: User, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'booking', icon: Calendar, color: 'text-violet-500', bg: 'bg-violet-500/10' },
    { id: 'payments', icon: CreditCard, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { id: 'technical', icon: Wrench, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { id: 'teachers', icon: Users, color: 'text-rose-500', bg: 'bg-rose-500/10' },
    { id: 'account', icon: Settings, color: 'text-slate-500', bg: 'bg-slate-500/10' },
]

// FAQ Data
const faqs: FAQ[] = [
    { id: 'q1', qKey: 'helpCenter.faq.q1', aKey: 'helpCenter.faq.a1' },
    { id: 'q2', qKey: 'helpCenter.faq.q2', aKey: 'helpCenter.faq.a2' },
    { id: 'q3', qKey: 'helpCenter.faq.q3', aKey: 'helpCenter.faq.a3' },
    { id: 'q4', qKey: 'helpCenter.faq.q4', aKey: 'helpCenter.faq.a4' },
    { id: 'q5', qKey: 'helpCenter.faq.q5', aKey: 'helpCenter.faq.a5' },
    { id: 'q6', qKey: 'helpCenter.faq.q6', aKey: 'helpCenter.faq.a6' },
]

export default function HelpCenterContent() {
    const { t } = useLanguage()
    const [searchQuery, setSearchQuery] = useState('')
    const [openFAQ, setOpenFAQ] = useState<string | null>(null)

    const toggleFAQ = (id: string) => {
        setOpenFAQ(openFAQ === id ? null : id)
    }

    return (
        <main className="min-h-screen bg-slate-50 font-sans pb-24">
            {/* 1️⃣ Hero Section */}
            <section className="relative bg-primary-900 pt-32 pb-24 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-primary-900" />
                    <div className="absolute top-0 end-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 start-0 w-[600px] h-[600px] bg-primary-800/20 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" />
                </div>

                <div className="container-custom relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
                    >
                        {t('helpCenter.title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-lg text-blue-100/80 mb-10 max-w-2xl mx-auto"
                    >
                        {t('helpCenter.subtitle')}
                    </motion.p>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-xl mx-auto relative group"
                    >
                        <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative flex items-center bg-white rounded-full p-2 shadow-xl shadow-black/5 ring-1 ring-black/5">
                            <div className="ps-4 text-slate-400">
                                <Search size={22} />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('helpCenter.searchPlaceholder')}
                                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 px-4 py-3 text-slate-700 placeholder:text-slate-400 font-medium"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="container-custom relative z-20 -mt-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-8 space-y-12">

                        {/* 2️⃣ Help Categories Section */}
                        <section>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {categories.map((category, index) => {
                                    const Icon = category.icon
                                    return (
                                        <motion.div
                                            key={category.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                        >
                                            <button className="w-full text-start group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 ring-1 ring-slate-200 transition-all duration-300 transform hover:-translate-y-1">
                                                <div className="flex items-start gap-4">
                                                    <div className={`p-3 rounded-xl ${category.bg} ${category.color} transition-colors`}>
                                                        <Icon size={24} strokeWidth={2} />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                                                            {t(`helpCenter.categories.${category.id}.title`)}
                                                        </h3>
                                                        <p className="text-slate-500 text-sm leading-relaxed">
                                                            {t(`helpCenter.categories.${category.id}.desc`)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </button>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </section>

                        {/* 3️⃣ Frequently Asked Questions Section */}
                        <section className="bg-white rounded-3xl p-8 shadow-sm ring-1 ring-slate-200">
                            <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">
                                {t('helpCenter.faq.title')}
                            </h2>
                            <div className="space-y-4">
                                {faqs.map((faq, index) => {
                                    const isOpen = openFAQ === faq.id
                                    return (
                                        <motion.div
                                            key={faq.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="border border-slate-200 rounded-2xl overflow-hidden bg-white hover:border-blue-200 transition-colors"
                                        >
                                            <button
                                                onClick={() => toggleFAQ(faq.id)}
                                                className="w-full flex items-center justify-between p-5 text-start focus:outline-none"
                                            >
                                                <span className={`font-semibold text-lg transition-colors ${isOpen ? 'text-primary-600' : 'text-slate-800'}`}>
                                                    {t(faq.qKey)}
                                                </span>
                                                <div className={`flex-shrink-0 ms-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-600' : 'text-slate-400'}`}>
                                                    <ChevronDown size={20} strokeWidth={2.5} />
                                                </div>
                                            </button>
                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                    >
                                                        <div className="px-5 pb-5 pt-1 text-slate-600 leading-relaxed border-t border-slate-50 mt-2">
                                                            {t(faq.aKey)}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4 space-y-8 mt-10 lg:mt-0">

                        {/* 4️⃣ Contact Support Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-primary-900/20"
                        >
                            <div className="absolute top-0 end-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                                    <Mail className="text-blue-200" size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{t('helpCenter.contact.title')}</h3>
                                <p className="text-blue-100/80 text-sm mb-6">
                                    {t('helpCenter.contact.subtitle')}
                                </p>
                                <div className="mb-8 p-4 bg-white/5 rounded-xl border border-white/10">
                                    <p className="text-sm text-blue-200/70 mb-1">Support Email</p>
                                    <p className="font-medium text-lg text-white font-mono break-all">support@lingova.academy</p>
                                </div>
                                <a
                                    href="mailto:support@lingova.academy"
                                    className="block w-full text-center bg-gradient-to-r from-accent to-blue-500 text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    {t('helpCenter.contact.button')}
                                </a>
                            </div>
                        </motion.div>

                        {/* 5️⃣ Quick Links Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.7 }}
                            className="bg-white rounded-3xl p-8 shadow-sm ring-1 ring-slate-200"
                        >
                            <h3 className="text-lg font-bold text-slate-900 mb-6">
                                {t('helpCenter.quickLinks.title')}
                            </h3>
                            <ul className="space-y-4">
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <li key={num}>
                                        <button className="w-full flex items-center justify-between group text-start">
                                            <span className="text-slate-600 group-hover:text-primary-600 font-medium transition-colors">
                                                {t(`helpCenter.quickLinks.link${num}`)}
                                            </span>
                                            <ArrowRight size={16} className="text-slate-300 group-hover:text-primary-600 transform group-hover:translate-x-1 transition-all" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                    </div>
                </div>
            </div>
        </main>
    )
}
