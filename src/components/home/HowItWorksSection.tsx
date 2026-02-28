'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { BookOpen, Video, MessageCircle, ArrowRight } from 'lucide-react'
import { motion, Variants } from 'framer-motion'
import { Button } from '@/components/ui/Button'

/**
 * How It Works Section Component
 * Redesigned with premium "Billion Dollar SaaS" aesthetic
 */
export default function HowItWorksSection() {
  const { t } = useLanguage()

  const steps = [
    {
      icon: BookOpen,
      title: 'Learn with Structure',
      description: t('howItWorks.learn.description'),
      image: '/images/structure.jpg',
    },
    {
      icon: Video,
      title: 'Practice with Teachers',
      description: t('howItWorks.practice.description'),
      image: '/images/practice-teachers.jpg',
    },
    {
      icon: MessageCircle,
      title: 'Use the Language',
      description: t('howItWorks.communicate.description'),
      image: '/images/use-language.png', // Note: Check if png extension is correct, likely needs verification or fallback
    },
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-blue-100/20 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-50/30 rounded-full blur-[100px] translate-x-1/3 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#1E3A8A] mb-6 tracking-tight">
              {t('howItWorks.title')}
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 to-sky-300 mx-auto rounded-full mb-6" />
            <p className="text-slate-600 max-w-2xl mx-auto text-lg lg:text-xl leading-relaxed font-medium">
              A scientifically proven method designed for rapid acquisition.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-16"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative flex flex-col h-full"
            >
              <div className="relative p-2 h-full">
                <div className="absolute inset-0 bg-white rounded-[24px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)] border border-blue-100/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_50px_-10px_rgba(30,58,138,0.12)]" />

                <div className="relative p-6 lg:p-8 flex flex-col h-full z-10">
                  {/* Step Number */}
                  <div className="absolute -top-6 left-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center text-white text-2xl font-bold py-2 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300 z-20 font-display">
                    {index + 1}
                  </div>

                  {/* Image Area */}
                  <div className="mt-8 mb-8 rounded-2xl overflow-hidden h-52 w-full relative shadow-sm group-hover:shadow-md transition-shadow">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Overlay Gradient for Text Contrast just in case, though not sticking text on image here */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <step.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-[#1E3A8A] font-display">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-slate-500 leading-relaxed text-base flex-grow">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center"
        >
          <Link href="/placement-test">
            <Button
              as="div"
              className="rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white shadow-lg shadow-blue-500/25 px-10 py-6 h-auto text-lg font-bold tracking-wide transition-all transform hover:-translate-y-1 hover:shadow-xl flex items-center gap-3"
            >
              {t('howItWorks.cta') || 'Test My Level'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
