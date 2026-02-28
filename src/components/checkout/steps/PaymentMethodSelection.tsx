'use client'

import React from 'react'
import { CreditCard, Banknote, ArrowLeft, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

interface PaymentMethodSelectionProps {
    onSelect: (method: 'online' | 'cash') => void
    onBack: () => void
}

export default function PaymentMethodSelection({ onSelect, onBack }: PaymentMethodSelectionProps) {
    return (
        <div className="p-6 md:p-8">
            {/* Header */}
            <button onClick={onBack} className="flex items-center text-gray-400 hover:text-primary-600 transition-colors mb-6">
                <ArrowLeft size={18} className="mr-1" /> Back
            </button>

            <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-primary-900 mb-2">Choose Your Payment Method</h2>
                <p className="text-gray-500">Select the option that suits you best.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {/* Online Payment */}
                <button
                    onClick={() => onSelect('online')}
                    className="group relative flex flex-col p-6 rounded-2xl border-2 border-primary-100 bg-white hover:border-primary-500 hover:shadow-xl transition-all duration-300 text-left"
                >
                    <div className="absolute top-4 right-4 text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        <CheckCircle2 size={24} />
                    </div>

                    <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mb-4 group-hover:scale-110 transition-transform">
                        <CreditCard size={24} />
                    </div>

                    <h3 className="text-lg font-bold text-primary-900 mb-1">Pay Online Securely</h3>
                    <p className="text-sm text-gray-500 mb-4">Card / PayPal</p>

                    {/* Payment Icons */}
                    <div className="flex gap-2 mb-6">
                        <Image src="/images/visa.png" alt="Visa" width={30} height={20} className="h-5 w-auto object-contain" />
                        <Image src="/images/card.png" alt="Mastercard" width={30} height={20} className="h-5 w-auto object-contain" />
                    </div>

                    <ul className="space-y-2 mt-auto">
                        <li className="flex items-center text-xs font-medium text-green-600">
                            <CheckCircle2 size={12} className="mr-2" /> Instant confirmation
                        </li>
                        <li className="flex items-center text-xs font-medium text-green-600">
                            <CheckCircle2 size={12} className="mr-2" /> Immediate seat reservation
                        </li>
                    </ul>

                    <div className="mt-6 w-full py-3 bg-primary-50 text-primary-700 font-bold text-center rounded-xl group-hover:bg-primary-600 group-hover:text-white transition-colors">
                        Pay Online Now
                    </div>

                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                        Recommended
                    </div>
                </button>

                {/* Cash Payment */}
                <button
                    onClick={() => onSelect('cash')}
                    className="group relative flex flex-col p-6 rounded-2xl border border-gray-100 bg-white hover:border-gray-300 hover:shadow-lg transition-all duration-300 text-left"
                >
                    <div className="absolute top-4 right-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                        <CheckCircle2 size={24} />
                    </div>

                    <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600 mb-4 group-hover:scale-110 transition-transform">
                        <Banknote size={24} />
                    </div>

                    <h3 className="text-lg font-bold text-primary-900 mb-1">Pay in Cash</h3>
                    <p className="text-sm text-gray-500 mb-4">Cash Plus / Wafacash</p>

                    <div className="flex gap-2 mb-6 text-xs text-gray-400 font-medium h-5 items-center">
                        Pay at nearest agency
                    </div>

                    <ul className="space-y-2 mt-auto">
                        <li className="flex items-center text-xs text-gray-500">
                            <CheckCircle2 size={12} className="mr-2" /> Pay at any agency
                        </li>
                        <li className="flex items-center text-xs text-gray-500">
                            <CheckCircle2 size={12} className="mr-2" /> Confirm via WhatsApp
                        </li>
                    </ul>

                    <div className="mt-6 w-full py-3 bg-gray-50 text-gray-700 font-bold text-center rounded-xl group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                        Pay via Cash Plus
                    </div>
                </button>
            </div>
        </div>
    )
}
