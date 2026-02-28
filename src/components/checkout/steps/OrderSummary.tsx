'use client'

import React, { useState } from 'react'
import { UserData } from '../CheckoutFlow'
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Check, Lock, ShieldCheck } from 'lucide-react'

interface OrderSummaryProps {
    userData: UserData
    method: 'online' | 'cash'
    onBack: () => void
    onSuccess: () => void
}

export default function OrderSummary({ userData, method, onBack, onSuccess }: OrderSummaryProps) {
    const [isProcessing, setIsProcessing] = useState(false)

    // Handle missing price with a default
    const price = userData.price || 0
    // Format plan name
    const planName = userData.planName || (userData.packageId + ' Plan')

    const handlePay = () => {
        setIsProcessing(true)
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false)
            onSuccess()
        }, 2000)
    }

    return (
        <div className="p-6 md:p-8">
            <button onClick={onBack} className="flex items-center text-gray-400 hover:text-primary-600 transition-colors mb-6">
                <ArrowLeft size={18} className="mr-1" /> Back
            </button>

            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-2">Secure Payment</h2>
                <p className="text-gray-500">Youre one step away from starting your learning journey.</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
                <div className="flex justify-between items-start mb-4 border-b border-gray-200 pb-4">
                    <div>
                        <h3 className="font-bold text-lg text-primary-900 capitalize">{planName}</h3>
                        <p className="text-sm text-gray-500">{userData.language} Learning Program</p>
                    </div>
                    <div className="text-right">
                        <span className="block text-2xl font-bold text-primary-900">${price.toFixed(2)}</span>
                        {userData.packageId.includes('6-months') && (
                            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">Best Value</span>
                        )}
                    </div>
                </div>

                <ul className="space-y-3">
                    <li className="flex items-center text-sm text-gray-700">
                        <Check size={16} className="text-green-500 mr-2" /> Live teachers via Zoom
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                        <Check size={16} className="text-green-500 mr-2" /> 60-minute sessions
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                        <Check size={16} className="text-green-500 mr-2" /> Official Certificate Included
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                        <Check size={16} className="text-green-500 mr-2" /> 14-Day Money-Back Guarantee
                    </li>
                </ul>
            </div>

            <div className="space-y-4">
                <Button
                    onClick={handlePay}
                    disabled={isProcessing}
                    fullWidth
                    size="lg"
                    variant="primary"
                    className="rounded-xl py-4 font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all bg-green-600 hover:bg-green-700 border-transparent text-white"
                >
                    {isProcessing ? 'Processing...' : 'Confirm & Pay 900 MAD'}
                </Button>

                <div className="flex justify-center items-center gap-2 text-xs text-gray-400">
                    <ShieldCheck size={14} />
                    <span>Secure SSL Encrypted Payment</span>
                </div>
            </div>
        </div>
    )
}
