import React from 'react'
import { Metadata } from 'next'
import HelpCenterContent from './HelpCenterContent'

export const metadata: Metadata = {
    title: 'Help Center | Lingova',
    description: 'Find answers, solve problems, and get support for your Lingova experience.',
}

export default function HelpCenterPage() {
    return <HelpCenterContent />
}
