'use client'

import React from 'react'

export default function PressSection() {
    const press = [
        'FORBES MENA',
        'EDTECH REVIEW',
        'GULF TIMES',
        'STUDY ABROAD TODAY'
    ]

    return (
        <section className="bg-surface-light/90 py-12 border-t border-gray-100">
            <div className="container-custom">
                <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
                    {press.map((name, index) => (
                        <span
                            key={index}
                            className="font-display font-bold text-sm md:text-base tracking-[0.3em] text-primary-900 uppercase"
                        >
                            {name}
                        </span>
                    ))}

                    {/* Mock Logo Placeholder for 'N' icon seen in screenshot */}
                    <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white font-display font-bold text-xs">
                        N
                    </div>
                </div>
            </div>
        </section>
    )
}
