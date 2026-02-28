'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

/**
 * Final CTA Section Component
 * Strong call-to-action with dark background
 */
export default function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="bg-primary-900 py-24 relative overflow-hidden">
      {/* Background Pattern - Professional & Subtle */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-primary-900" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-800/40 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.05]" />
      </div>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white font-display font-bold text-4xl md:text-5xl mb-8 tracking-tight">
            Start Communicating with Confidence
          </h2>
          <p className="text-primary-200 text-xl mb-12 max-w-2xl mx-auto font-light">
            {t('cta.subtitle')}
          </p>
          <Link href="/checkout">
            <Button
              as="div"
              variant="primary"
              size="xl"
              className="bg-white text-primary-900 hover:bg-white/90 px-10 py-5 text-lg rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              {t('cta.button')}
            </Button>
          </Link>
        </div>
      </div>
    </section >
  )
}
