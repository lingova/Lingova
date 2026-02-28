'use client'

import React from 'react'
import { Button } from '@/components/ui/Button'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
// import Confetti from 'react-confetti' // Optional, typically good for success pages
// Since I cannot install packages, I will simulate confetti or just use CSS animation if needed. 
// I will not use `react-confetti` to avoid missing dependency errors if it's not installed.

export default function Success() {
    return (
        <div className="p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <CheckCircle2 size={40} />
            </div>

            <h2 className="text-3xl font-bold text-primary-900 mb-4">🎉 Payment Successful!</h2>
            <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                Welcome to Lingova! Your seat has been confirmed. Our team will contact you on WhatsApp shortly with your schedule.
            </p>

            <div className="bg-primary-50 rounded-xl p-6 mb-8 max-w-md mx-auto text-left">
                <h3 className="font-bold text-primary-900 mb-2">Next Steps:</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                        <span className="text-primary-500 font-bold">1.</span> Check your WhatsApp for a welcome message.
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-primary-500 font-bold">2.</span> You will receive your class schedule and Zoom link.
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-primary-500 font-bold">3.</span> Classes start soon! Prepare your learning space.
                    </li>
                </ul>
            </div>

            <Link href="/dashboard">
                <Button
                    fullWidth
                    size="lg"
                    variant="primary"
                    className="rounded-xl py-4 font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                    Go to My Dashboard <ArrowRight className="ml-2" />
                </Button>
            </Link>
        </div>
    )
}
