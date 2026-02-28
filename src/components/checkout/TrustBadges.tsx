import React from 'react'
import { ShieldCheck, Lock, BadgeCheck } from 'lucide-react'

export default function TrustBadges() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-6 opacity-80">
            <div className="flex items-center gap-2 text-neutral-500">
                <Lock className="w-4 h-4 text-neutral-400" />
                <span className="text-xs font-medium">100% Secure SSL</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
                <BadgeCheck className="w-4 h-4 text-neutral-400" />
                <span className="text-xs font-medium">30-Day Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
                <ShieldCheck className="w-4 h-4 text-neutral-400" />
                <span className="text-xs font-medium">Secure Payment</span>
            </div>
        </div>
    )
}
