import type { Metadata } from 'next'
import LiveClassesContent from './LiveClassesContent'
export const metadata: Metadata = {
  title: 'Live Language Classes - Lingova',
  description: 'Book live sessions with certified native tutors. Small group classes for English, French, and Arabic.',
  openGraph: {
    title: 'Live Interactive Language Classes | Lingova',
    description: 'Real-time learning with experts. Join a class today and practice speaking immediately.',
    url: 'https://lingova.com/live-classes',
    type: 'website',
  },
}

export default function LiveClassesPage() {
  return <LiveClassesContent />
}
