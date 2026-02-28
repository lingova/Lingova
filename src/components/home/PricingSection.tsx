'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import Card from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Check, Star } from 'lucide-react'
import { clsx } from 'clsx'

/**
 * Pricing Section Component
 * Transparent, trust-based pricing with no fake discounts.
 */
export default function PricingSection() {
  const { t } = useLanguage()

  const plans = [
    {
      id: 'starter',
      title: 'Starter',
      price: 'Free',
      period: 'forever',
      description: 'Perfect for casual learners exploring a new language.',
      features: ['Access to basic vocabulary courses', '5 minutes of AI practice daily', 'Community forum access'],
      cta: 'Start Learning',
      popular: false,
    },
    {
      id: 'pro',
      title: 'Pro',
      price: '$12',
      period: '/month',
      description: 'Serious learners aiming for fluency with unlimited access.',
      features: ['Unlimited AI Tutor access', 'Full course library (EN/FR/AR)', 'Certified Certificates', 'Offline mode'],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      id: 'tutoring',
      title: 'Live Tutoring',
      price: '$45',
      period: '/month',
      description: 'Accelerate your progress with expert personal coaching.',
      features: ['Everything in Pro', '4 Live 1-on-1 sessions/mo', 'Personalized learning plan', 'Priority support'],
      cta: 'View Tutors',
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="section-padding bg-gray-50/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto font-light">
            Invest in your future with plans designed for every stage of your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={clsx(
                'relative flex flex-col',
                plan.popular && 'z-10'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center z-20">
                  <div className="bg-primary-900 text-white text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full flex items-center gap-1 shadow-lg">
                    <Star className="w-3 h-3 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <Card
                className={clsx(
                  'h-full flex flex-col p-8 rounded-2xl transition-all duration-300',
                  plan.popular
                    ? 'border-2 border-primary-900 bg-white shadow-premium-lg scale-105 relative z-10'
                    : 'border border-primary-100 bg-white hover:border-primary-200 hover:shadow-premium-sm'
                )}
              >
                {/* Header */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-primary-900 mb-2 font-display">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-primary-500 mb-6 min-h-[40px] leading-relaxed">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-bold text-primary-900 tracking-tight">
                      {plan.price}
                    </span>
                    {plan.price !== 'Free' && (
                      <span className="text-primary-500 font-medium">
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={clsx(
                        "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                        plan.popular ? "bg-primary-900 text-white" : "bg-primary-50 text-primary-900"
                      )}>
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </div>
                      <span className="text-primary-700 text-sm font-medium leading-tight pt-0.5">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href={`/payment?package=${plan.id}`} className="mt-auto">
                  <Button
                    as="div"
                    variant={plan.popular ? 'primary' : 'outline'}
                    fullWidth
                    size="lg"
                    className={clsx(
                      "rounded-xl py-4 font-bold text-sm transition-all duration-300",
                      plan.popular
                        ? "bg-primary-900 text-white hover:bg-primary-800 shadow-lg hover:shadow-xl hover:-translate-y-1"
                        : "border-primary-200 text-primary-900 hover:bg-primary-50 hover:border-primary-300"
                    )}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
