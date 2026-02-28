'use client'

import React, { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import clsx from 'clsx'

// Steps Components
import LanguageSelection from './steps/LanguageSelection'
import MotivationSelection from './steps/MotivationSelection'
import GoalSelection from './steps/GoalSelection'
import PlanSelection from './steps/PlanSelection'
import RegistrationForm from './steps/RegistrationForm'
import PaymentMethodSelection from './steps/PaymentMethodSelection'
import OrderSummary from './steps/OrderSummary'
import CashInstructions from './steps/CashInstructions'
import Success from './steps/Success'


// Types
export type CheckoutStep = 'language-selection' | 'motivation' | 'goal' | 'plan-selection' | 'registration' | 'payment-method' | 'summary' | 'cash-instructions' | 'success'

export interface UserData {
    fullName: string
    phone: string
    email: string
    language: string
    motivation: string
    goal: string
    packageId: string
    price?: number
    planName?: string
}

export default function CheckoutFlow() {
    const searchParams = useSearchParams()
    const initialPackage = searchParams.get('package') || 'pro' // Default to pro if not specified

    const [currentStep, setCurrentStep] = useState<CheckoutStep>('language-selection')
    const [userData, setUserData] = useState<UserData>({
        fullName: '',
        phone: '',
        email: '',
        language: '',
        motivation: '',
        goal: '',
        packageId: initialPackage
    })
    const [paymentMethod, setPaymentMethod] = useState<'online' | 'cash' | null>(null)

    // Progress Indicators
    const stepsList = [
        { id: 'language-selection', label: 'Language' },
        { id: 'motivation', label: 'Motivation' },
        { id: 'plan-selection', label: 'Plan' },
        { id: 'registration', label: 'Details' },
        { id: 'payment-method', label: 'Payment' },
    ]

    const getStepStatus = (stepId: string) => {
        const stepOrder = ['language-selection', 'motivation', 'plan-selection', 'registration', 'payment-method']

        // Map current step to an index in the visual progress bar
        let activeIndex = stepOrder.indexOf(currentStep)

        // Handle sub-steps or steps not in the main list
        if (currentStep === 'goal') activeIndex = stepOrder.indexOf('motivation')
        if (currentStep === 'summary' || currentStep === 'cash-instructions' || currentStep === 'success') activeIndex = stepOrder.indexOf('payment-method')

        const stepIndex = stepOrder.indexOf(stepId)

        if (stepIndex < activeIndex) return 'completed'
        if (stepIndex === activeIndex) return 'current'
        return 'upcoming'
    }


    // Handlers
    const handleLanguageSelect = (language: string) => {
        setUserData(prev => ({ ...prev, language }))
        setCurrentStep('motivation')
    }

    const handleMotivationSelect = (motivation: string) => {
        setUserData(prev => ({ ...prev, motivation }))
        setCurrentStep('goal')
    }

    const handleGoalSelect = (goal: string) => {
        setUserData(prev => ({ ...prev, goal }))
        setCurrentStep('plan-selection')
    }

    const handlePlanSelect = (planData: any) => {
        setUserData(prev => ({
            ...prev,
            packageId: planData.packageId,
            price: planData.price,
            planName: planData.details
        }))
        setCurrentStep('registration')
    }

    const handleRegistrationSubmit = (data: Partial<UserData>) => {
        setUserData(prev => ({ ...prev, ...data }))
        setCurrentStep('payment-method')
    }

    const handlePaymentMethodSelect = (method: 'online' | 'cash') => {
        setPaymentMethod(method)
        if (method === 'online') {
            setCurrentStep('summary')
        } else {
            setCurrentStep('cash-instructions')
        }
    }

    const handleBack = () => {
        if (currentStep === 'motivation') setCurrentStep('language-selection')
        if (currentStep === 'goal') setCurrentStep('motivation')
        if (currentStep === 'plan-selection') setCurrentStep('goal')
        if (currentStep === 'registration') setCurrentStep('plan-selection')
        if (currentStep === 'payment-method') setCurrentStep('registration')
        if (currentStep === 'summary' || currentStep === 'cash-instructions') setCurrentStep('payment-method')
    }

    return (
        <div className="w-full max-w-[900px] mx-auto">
            {/* New Horizontal Stepper */}
            <div className="mb-8 md:mb-12 pt-4">
                <div className="flex items-center justify-between relative max-w-2xl mx-auto px-4">
                    {/* Background Line */}
                    <div className="absolute left-0 top-3 w-full h-1 bg-gray-200 rounded-full -z-10" />

                    {/* Active Progress Line (Dynamic width based on current step) */}
                    <div
                        className="absolute left-0 top-3 h-1 bg-primary-600 rounded-full -z-10 transition-all duration-500 ease-out"
                        style={{
                            width: `${(Math.max(0, stepsList.findIndex(s => s.id === currentStep)) / (stepsList.length - 1)) * 100}%`
                        }}
                    />

                    {stepsList.map((step, index) => {
                        const status = getStepStatus(step.id)
                        const isCompleted = status === 'completed'
                        const isCurrent = status === 'current'

                        return (
                            <div key={step.id} className="flex flex-col items-center">
                                <div className={clsx(
                                    "w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold border-[3px] transition-all duration-300 z-10",
                                    isCompleted ? "bg-primary-600 border-primary-600 text-white" :
                                        isCurrent ? "bg-white border-primary-600 text-primary-600 scale-110 shadow-sm" :
                                            "bg-white border-gray-200 text-gray-300"
                                )}>
                                    {isCompleted ? <Check size={14} strokeWidth={4} /> :
                                        isCurrent ? <div className="w-2 h-2 rounded-full bg-primary-600" /> : null}
                                </div>
                                <span className={clsx(
                                    "absolute top-8 md:top-10 text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-300 w-24 text-center",
                                    isCurrent ? "text-primary-800 opacity-100 transform translate-y-0" :
                                        isCompleted ? "text-primary-600/70" : "text-gray-300 opacity-0 transform -translate-y-1"
                                )}>
                                    {step.label}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Main Content Card */}
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 md:p-10 border border-white/50 relative overflow-hidden">
                <AnimatePresence mode='wait'>
                    {currentStep === 'language-selection' && (
                        <motion.div
                            key="language-selection"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <LanguageSelection
                                selectedLanguage={userData.language}
                                onSelect={(lang) => setUserData(prev => ({ ...prev, language: lang }))}
                                onNext={() => setCurrentStep('motivation')}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'motivation' && (
                        <motion.div
                            key="motivation"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <MotivationSelection
                                onSelect={handleMotivationSelect}
                                onBack={handleBack}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'goal' && (
                        <motion.div
                            key="goal"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <GoalSelection
                                onSelect={handleGoalSelect}
                                onBack={handleBack}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'plan-selection' && (
                        <motion.div
                            key="plan-selection"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <PlanSelection
                                selectedLanguage={userData.language}
                                onNext={handlePlanSelect}
                                onBack={handleBack}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'registration' && (
                        <motion.div
                            key="registration"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <RegistrationForm
                                initialData={userData}
                                onSubmit={handleRegistrationSubmit}
                                onBack={handleBack}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'payment-method' && (
                        <motion.div
                            key="payment-method"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <PaymentMethodSelection
                                onSelect={handlePaymentMethodSelect}
                                onBack={handleBack}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'summary' && (
                        <motion.div
                            key="summary"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <OrderSummary
                                userData={userData}
                                method="online"
                                onBack={handleBack}
                                onSuccess={() => setCurrentStep('success')}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'cash-instructions' && (
                        <motion.div
                            key="cash-instructions"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <CashInstructions
                                userData={userData}
                                onBack={handleBack}
                            />
                        </motion.div>
                    )}

                    {currentStep === 'success' && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, type: "spring" }}
                        >
                            <Success />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
