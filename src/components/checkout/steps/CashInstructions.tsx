'use client'

import React from 'react'
import { UserData } from '../CheckoutFlow'
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Copy, MessageCircle } from 'lucide-react'

interface CashInstructionsProps {
    userData: UserData
    onBack: () => void
}

export default function CashInstructions({ userData, onBack }: CashInstructionsProps) {
    const whatsappNumber = "212XXXXXXXXX" // Placeholder
    const message = `Hello Lingova 👋%0AI would like to confirm my registration.%0AName: ${userData.fullName}%0ASelected Package: ${userData.packageId}%0APayment Method: Cash Plus / Wafacash%0AI will send the receipt shortly.`

    const handleWhatsAppClick = () => {
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
    }

    return (
        <div className="p-6 md:p-8">
            <button onClick={onBack} className="flex items-center text-gray-400 hover:text-primary-600 transition-colors mb-6">
                <ArrowLeft size={18} className="mr-1" /> Back
            </button>

            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-2">Cash Payment Instructions</h2>
                <p className="text-gray-500">Pay at any Cash Plus or Wafacash agency.</p>
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 mb-8 border border-yellow-100">
                <h3 className="font-bold text-lg text-yellow-800 mb-4 flex items-center gap-2">
                    Payment Details
                </h3>

                <div className="space-y-4 bg-white p-4 rounded-xl border border-yellow-100">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                        <span className="text-gray-500 text-sm">Recipient Name</span>
                        <span className="font-bold text-primary-900">Lingova</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                        <span className="text-gray-500 text-sm">Amount</span>
                        <span className="font-bold text-primary-900">900 MAD</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-sm">City</span>
                        <span className="font-bold text-primary-900">Casablanca</span>
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="font-medium text-yellow-800 mb-2">Next Steps:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-yellow-900">
                        <li>Go to the nearest Cash Plus / Wafacash agency.</li>
                        <li>Send <strong>900 MAD</strong> to the details above.</li>
                        <li>Take a clear photo of the receipt.</li>
                        <li>Send the receipt to us on WhatsApp below.</li>
                    </ol>
                </div>
            </div>

            <div className="space-y-4">
                <Button
                    onClick={handleWhatsAppClick}
                    fullWidth
                    size="lg"
                    className="rounded-xl py-4 font-bold text-lg shadow-lg hover:shadow-xl transition-all bg-green-500 hover:bg-green-600 text-white border-transparent"
                >
                    <MessageCircle className="mr-2" /> Contact Us on WhatsApp
                </Button>

                <p className="text-center text-xs text-gray-400">
                    Seats are limited. Confirmation required after payment only.
                </p>
            </div>
        </div>
    )
}
