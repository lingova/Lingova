import React from 'react'
import { Metadata } from 'next'
import MethodologyContent from '@/components/methodology/MethodologyContent'

export const metadata: Metadata = {
    title: 'Our Methodology — How Lingova Teaches Languages',
    description: 'A science-backed, hybrid AI + teacher method that accelerates language learning. Placement test, tailored curriculum, live practice, real results.',
    openGraph: {
        title: 'Our Methodology — How Lingova Teaches Languages',
        description: 'A science-backed, hybrid AI + teacher method that accelerates language learning.',
        url: 'https://lingova.com/methodology',
        siteName: 'Lingova',
        images: [
            {
                url: 'https://lingova.com/images/methodology-og.jpg', // Placeholder for OG image
                width: 1200,
                height: 630,
                alt: 'Lingova Methodology - AI + Human Teachers',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
}

export default function MethodologyPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Our Methodology — How Lingova Teaches Languages',
        description: 'A science-backed, hybrid AI + teacher method that accelerates language learning.',
        url: 'https://lingova.com/methodology',
        mainEntity: {
            '@type': 'EducationalOccupationalProgram',
            name: 'Lingova Language Method',
            description: 'Hybrid language learning combining AI practice and live human instruction.',
            educationalCredentialAwarded: 'Level Certificate (CEFR)',
            provider: {
                '@type': 'Organization',
                name: 'Lingova',
                url: 'https://lingova.com'
            }
        }
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <MethodologyContent />
        </>
    )
}
