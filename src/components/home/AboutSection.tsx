'use client'

import React from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { motion } from 'framer-motion'
import LiveActivityBadge from './LiveActivityBadge'

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section className="section-padding bg-white/90 overflow-hidden relative">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rtl:order-2"
          >
            <div className="inline-block relative mb-4">
              <span className="text-accent font-bold tracking-widest uppercase text-sm relative z-10">
                {t('about.title')}
              </span>
              <div className="absolute bottom-0 left-0 w-full h-2 bg-accent/20 -rotate-1 rounded-full -z-0" />
            </div>

            <h2 className="font-display font-bold text-4xl lg:text-5xl text-primary-900 mb-6 leading-tight">
              <span className="text-accent">{t('about.highlight')}</span>
            </h2>

            <p className="text-lg text-primary-600 leading-relaxed mb-8">
              {t('about.description')}
            </p>

            <div className="flex gap-8">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary-900">50+</span>
                <span className="text-sm text-primary-500 uppercase tracking-wide">{t('stats.expertTutors')}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary-900">10k+</span>
                <span className="text-sm text-primary-500 uppercase tracking-wide">{t('stats.students')}</span>
              </div>
            </div>
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rtl:order-1"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-primary-100 transform transition-transform duration-500 hover:scale-[1.01]">
              <Image
                src="/images/lingova-hero-banner.png"
                alt="Lingova learning experience"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent pointer-events-none" />
            </div>

            {/* Decorative Elements - Subtle */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary-900/5 rounded-full blur-3xl -z-10" />

            {/* Floating Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute z-20"
              style={{
                bottom: '12px',
                right: '12px'
              }}
            >
              <div className="hidden lg:block lg:absolute" style={{ bottom: '8px', right: '8px' }}>
                <LiveActivityBadge />
              </div>
              <div className="block lg:hidden absolute" style={{ bottom: '0', right: '0' }}>
                <LiveActivityBadge />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
