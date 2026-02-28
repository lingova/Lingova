import type { Metadata } from 'next'
import Image from 'next/image'
import { Inter, Cairo, Outfit } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import BottomNav from '@/components/layout/BottomNav'
import Footer from '@/components/layout/Footer'
import { LanguageProvider } from '@/context/LanguageContext'
import { AuthProvider } from '@/context/AuthContext'

// Font configurations
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
})

const cairo = Cairo({
  subsets: ['arabic'],
  display: 'swap',
  variable: '--font-cairo',
})

// SEO Metadata
export const metadata: Metadata = {
  title: {
    default: 'Lingova - Learn Languages for Real Communication',
    template: '%s | Lingova',
  },
  description: 'Structured courses, live teachers, and guided practice — all in one online language school. Learn English, French, Arabic with Lingova.',
  keywords: ['language learning', 'online courses', 'live classes', 'English', 'French', 'Arabic', 'language school'],
  authors: [{ name: 'Lingova' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lingova.com',
    siteName: 'Lingova',
    title: 'Lingova - Learn Languages for Real Communication',
    description: 'Structured courses, live teachers, and guided practice — all in one online language school.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lingova - Learn Languages for Real Communication',
    description: 'Structured courses, live teachers, and guided practice — all in one online language school.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  console.log("RootLayout Mounted");
  return (
    <html lang="en" className={`${inter.variable} ${cairo.variable} ${outfit.variable}`}>
      <body className="min-h-screen flex flex-col relative">
        {/* Global Background Image */}
        <div className="fixed inset-0 z-[-10] w-full h-full pointer-events-none">
          <Image
            src="/images/website-background.jpg"
            alt="Background"
            fill
            priority
            quality={100}
            className="object-cover opacity-60"
          />
        </div>

        <LanguageProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <BottomNav />
            <Footer />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
