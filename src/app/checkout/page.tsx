'use client'

import React, { Suspense } from 'react'
import CheckoutFlow from '@/components/checkout/CheckoutFlow'
import { LanguageProvider } from '@/context/LanguageContext'

export default function CheckoutPage() {
    return (
        <LanguageProvider>
            <main className="min-h-screen bg-[#F8FAFC] py-8 md:py-12 flex flex-col items-center">
                <div className="w-full max-w-[900px] px-4 relative z-10">
                    {/* Header */}
                    <div className="text-center mb-10">
                        {/* Logo or Brand Name could go here if not in Navbar */}
                    </div>

                    {/* Flow */}
                    <Suspense fallback={<div className="text-center py-20 text-neutral-400">Loading...</div>}>
                        <CheckoutFlow />
                    </Suspense>
                </div>
            </main>
        </LanguageProvider>
    )
}
