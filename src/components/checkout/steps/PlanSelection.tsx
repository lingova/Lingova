'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { CheckCircle2, ChevronDown, Info, Star, Gift } from 'lucide-react'
import { clsx } from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'

interface PlanSelectionProps {
    selectedLanguage: string
    onNext: (planData: any) => void
    onBack: () => void
}

const features = [
    '60-minute live classes',
    'Native-level teachers',
    'Available on Zoom 24/7',
    'Official Certificate included'
]

const plans = [
    {
        id: 'monthly',
        name: 'Monthly',
        classes: '4 Classes/mo',
        pricePerMonth: 59.00,
        totalBilled: 59.00,
        description: 'Flexible, cancel anytime.',
        save: null,
        popular: false,
        gift: null
    },
    {
        id: '3-months',
        name: '3 Months',
        classes: '12 Classes total',
        pricePerMonth: 49.00,
        totalBilled: 147.00,
        description: 'Great for building a habit.',
        save: '15%',
        popular: true,
        gift: null
    },
    {
        id: '6-months',
        name: '6 Months',
        classes: '24 Classes total',
        pricePerMonth: 39.00,
        totalBilled: 234.00,
        description: 'Best value for fluency.',
        save: '35%',
        popular: false,
        gift: 'Get 1 Month FREE'
    }
]

export default function PlanSelection({ selectedLanguage, onNext, onBack }: PlanSelectionProps) {
    const [selectedPlan, setSelectedPlan] = useState(plans[1].id) // Default to popular (3 months)

    // Safety check: ensure we always found a plan or fallback to the middle one
    const currentPlan = plans.find(p => p.id === selectedPlan) || plans[1]

    const handleSubmit = () => {
        onNext({
            packageId: selectedPlan,
            price: currentPlan.totalBilled,
            details: `${currentPlan.name} Plan`
        })
    }

    return (
        <div className="p-6 md:p-8">
            {/* Header Features */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-6 text-center md:text-left">
                    Choose your path to fluency
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="text-green-500 w-5 h-5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-primary-50/50 -mx-6 md:-mx-8 px-6 md:px-8 py-8 border-t border-gray-100">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Left Column: Context */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-primary-900 mb-1">Your Plan</h3>
                            <p className="text-sm text-gray-500">Selected Language: <span className="font-bold text-primary-700">{selectedLanguage || 'English'}</span></p>
                        </div>

                        <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                    <Gift size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">Special Offer Unlocked!</h4>
                                    <p className="text-xs text-gray-500 mt-1">Select the 6-month plan to get <span className="font-bold text-green-600">1 extra month for free</span>.</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Why Lingova?</label>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Our proven method combines live interaction with AI practice to accelerate your learning by 3x compared to traditional apps.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Plans */}
                    <div className="space-y-4">
                        {plans.map((plan) => (
                            <button
                                key={plan.id}
                                onClick={() => setSelectedPlan(plan.id)}
                                className={clsx(
                                    "w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all duration-300 relative group text-left",
                                    selectedPlan === plan.id
                                        ? "border-primary-600 bg-white shadow-lg ring-1 ring-primary-600 transform scale-[1.02] z-10"
                                        : "border-gray-100 bg-white hover:border-primary-200 hover:shadow-md text-gray-500"
                                )}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-6 bg-primary-900 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm flex items-center gap-1">
                                        <Star size={10} fill="currentColor" />
                                        Most Popular
                                    </div>
                                )}
                                {plan.gift && (
                                    <div className="absolute -top-3 right-6 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm flex items-center gap-1 animate-pulse">
                                        <Gift size={10} />
                                        {plan.gift}
                                    </div>
                                )}

                                <div>
                                    <div className="font-bold text-lg text-primary-900 flex items-center gap-2">
                                        {plan.name}
                                        {selectedPlan === plan.id && <CheckCircle2 size={18} className="text-primary-600" />}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">{plan.description}</div>
                                </div>

                                <div className="text-right">
                                    <div className="font-bold text-xl text-primary-900">${plan.pricePerMonth.toFixed(0)}<span className="text-sm font-normal text-gray-500">/mo</span></div>
                                    <div className={clsx(
                                        "text-xs",
                                        plan.save ? "text-green-600 font-bold" : "text-gray-400"
                                    )}>
                                        {plan.save ? `Save ${plan.save}` : `Total $${plan.totalBilled}`}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 flex items-center gap-4">
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={onBack}
                        className="text-gray-400 hover:text-gray-600 font-medium"
                    >
                        Back
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        fullWidth
                        size="lg"
                        className="rounded-xl py-4 font-bold text-lg shadow-lg hover:shadow-xl transition-all shine-effect ml-auto"
                    >
                        Start 7-Day Free Trial
                    </Button>
                </div>
            </div>
        </div>
    )
}
