'use client'

import React from 'react'
import { ShieldCheck, UserCheck, Star, HelpCircle, GraduationCap } from 'lucide-react'

export default function TrustSidebar() {
    return (
        <div className="space-y-6 sticky top-8">
            {/* Money Back Guarantee */}
            <div className="bg-white rounded-2xl shadow-premium-sm border border-gray-100 p-6 relative overflow-hidden group">
                {/* Background wash */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

                <div className="flex items-start gap-4 mb-4 relative z-10">
                    <div className="bg-green-100 text-green-700 p-2.5 rounded-xl shadow-sm">
                        <ShieldCheck size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h4 className="font-bold text-primary-900 text-base">30-Day Guarantee</h4>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">Risk-free trial. Refund within 30 days if not satisfied.</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 relative z-10 pt-4 border-t border-gray-50">
                    <div className="bg-blue-100 text-blue-700 p-2.5 rounded-xl shadow-sm">
                        <GraduationCap size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h4 className="font-bold text-primary-900 text-base">Official Certificate</h4>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">Recognized accreditation upon course completion.</p>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="bg-primary-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-premium">
                {/* Decor */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-accent/20 rounded-full blur-3xl opacity-50" />
                <div className="absolute top-8 right-8 text-primary-800/50">
                    <Star size={48} fill="currentColor" strokeWidth={0} />
                </div>

                <div className="relative z-10">
                    <div className="flex gap-1 text-yellow-400 mb-4">
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                    </div>
                    <p className="text-sm font-medium italic mb-6 leading-relaxed text-primary-100">"This platform changed my career path. The live sessions with native speakers are incredibly effective."</p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white text-primary-900 flex items-center justify-center font-bold text-sm shadow-md">
                            JD
                        </div>
                        <div>
                            <p className="text-xs font-bold text-white">John Doe</p>
                            <p className="text-[10px] text-primary-300">Software Engineer</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Support */}
            <div className="flex items-center justify-center gap-2 text-gray-400 text-xs font-medium">
                <HelpCircle size={14} />
                <span>Need help? <a href="#" className="underline hover:text-primary-600 transition-colors">Chat with support</a></span>
            </div>
        </div>
    )
}
