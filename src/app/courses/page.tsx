import type { Metadata } from 'next'
import CoursesContent from './CoursesContent'

// Enterprise SEO Metadata
export const metadata: Metadata = {
  title: 'All Courses - Lingova',
  description: 'Browse our premium language courses in English, French, and Arabic. From beginner to advanced levels, find the perfect path for your learning journey.',
  openGraph: {
    title: 'Explore Premium Language Courses | Lingova',
    description: 'Master a new language with Lingova. Expert-led courses, interactive lessons, and certified progress tracking.',
    url: 'https://lingova.com/courses',
    type: 'website',
  },
}

export default function CoursesPage() {
  return <CoursesContent />
}
