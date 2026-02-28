'use client'

import React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { Check } from 'lucide-react'

/**
 * Why Lingova Section Component
 * Key differentiators and benefits
 */
export default function WhyLingovaSection() {
  const { t } = useLanguage()

  const benefits = [
    t('whyLingova.teachers'),
    t('whyLingova.support'),
    t('whyLingova.packages'),
    t('whyLingova.interactive'),
    t('whyLingova.flexible'),
  ]

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background blobs for visual interest */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-[51%_1fr] gap-8 lg:gap-16 items-center">
          {/* Left Column: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.01] transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent mix-blend-multiply" />
              <img
                src="/images/why-lingova.jpg"
                alt="Why Lingova"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative blob behind image */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-br from-brand-cyan/20 to-brand-yellow/20 rounded-full blur-2xl" />
          </div>

          {/* Right Column: Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-accent bg-white mb-6 shadow-sm">
              <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-accent font-bold text-lg leading-none pt-0.5">{t('whyLingova.badge')}</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-primary-900 mb-8 leading-tight">
              {t('whyLingova.titleExtended')}
            </h2>

            <div className="space-y-5 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 mt-1">
                    <img
                      src="/images/checklist.png"
                      alt="Check"
                      className="w-6 h-6 object-contain group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <p className="text-lg text-primary-700 font-medium">{benefit}</p>
                </div>
              ))}
            </div>

            <button className="bg-brand-yellow hover:bg-yellow-500 text-primary-900 font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
              {t('whyLingova.cta')}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
