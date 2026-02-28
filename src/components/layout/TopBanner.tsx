'use client'

import React from 'react'
import { useLanguage } from '@/context/LanguageContext'

export default function TopBanner() {
    const { t } = useLanguage()

    return (
        <div className="bg-[#2cc9da] text-white text-center py-2 px-4 text-sm md:text-base font-medium relative z-[60]">
            <div className="container-custom">
                {t('promo.topBanner')}
            </div>
        </div>
    )
}
