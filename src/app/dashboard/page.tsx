import type { Metadata } from 'next'
import DashboardContent from './DashboardContent'

export const metadata: Metadata = {
  title: 'My Dashboard - Lingova',
  description: 'Track your language learning progress, streaks, and upcoming classes.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function DashboardPage() {
  return <DashboardContent />
}
