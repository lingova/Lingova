'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Trophy, Star } from 'lucide-react'
import PremiumHeroComposition from './PremiumHeroComposition'
import { useLanguage } from '@/context/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()
  const ROLES = [t('hero.roles.0'), t('hero.roles.1'), t('hero.roles.2')]
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-32 overflow-hidden bg-[#F8FAFF]">

      {/* Background Decor */}
      <div className="absolute top-0 end-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 start-0 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left Content - 5/12 width */}
          <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-start text-center lg:text-start">

            {/* Trusted Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mb-8 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-blue-50/80 border border-blue-100 text-blue-600 shadow-sm backdrop-blur-sm"
            >
              <Trophy className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold tracking-wide uppercase">{t('hero.trustedBadge')}</span>
            </motion.div>

            <h1 className="font-display font-bold text-[#0B1F3A] leading-[1.1] tracking-tight mb-6 text-3xl md:text-[50px] lg:text-[60px]">
              {t('hero.title.1')} <br className="hidden lg:block" />
              <span className="inline-block">
                {t('hero.title.2.accent')}{' '}
                <div className="h-[1.2em] relative overflow-hidden inline-flex align-bottom align-text-bottom w-full lg:w-auto justify-center lg:justify-start min-w-[200px] lg:min-w-0">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIndex]}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -40, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="absolute lg:start-0 text-[#4F6DF5] whitespace-nowrap"
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                  {/* Invisible placeholder */}
                  <span className="invisible whitespace-nowrap">{ROLES.reduce((a, b) => a.length > b.length ? a : b)}&nbsp;</span>
                </div>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#5F6B7A] font-medium mb-8 max-w-[600px] leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/checkout" className="w-full sm:w-auto">
                <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                  <Button
                    as="div"
                    className="w-full sm:w-auto bg-[#4F6DF5] hover:bg-[#3d5bc9] text-white rounded-xl px-8 py-4 text-base font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {t('hero.cta.primary')} <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              </Link>

              <Link href="/placement-test" className="w-full sm:w-auto">
                <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                  <Button
                    as="div"
                    variant="outline"
                    className="w-full sm:w-auto bg-white border-2 border-blue-50 text-blue-700 hover:bg-blue-50/50 hover:border-blue-100 rounded-xl px-8 py-4 text-base font-bold transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {t('hero.cta.secondary')}
                  </Button>
                </motion.div>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500'].map((bg, i) => (
                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold ${bg}`}>
                      {['JD', 'SM', 'AK', 'LM'][i]}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col text-start">
                  <span className="font-bold text-[#0B1F3A] text-lg leading-none">10,000+</span>
                  <span className="text-gray-500 text-xs">{t('hero.activeLearners')}</span>
                </div>
              </div>
              <div className="hidden sm:block h-8 w-px bg-gray-200" />
              <div className="flex flex-col items-center sm:items-start">
                <div className="flex gap-1 text-yellow-400 mb-0.5">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <div className="text-gray-500 font-medium">
                  <strong className="text-[#0B1F3A]">4.9/5</strong> {t('hero.studentRating')}
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Right Visual (Moved outside container for full-bleed right edge) */}
      <div className="w-full lg:absolute lg:end-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-[48%] mt-12 lg:mt-0 px-4 md:px-8 lg:px-0 pointer-events-none z-10">
        <div className="relative w-full h-full pointer-events-auto">
          <PremiumHeroComposition />
        </div>
      </div>
    </section>
  )
}
