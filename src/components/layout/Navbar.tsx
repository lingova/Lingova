'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'
import { Menu, X, Globe, User, LogIn } from 'lucide-react'
import { useLanguage, Language, languageNames } from '@/context/LanguageContext'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/Button'

import TopBanner from './TopBanner'

/**
 * Main Navigation Component
 * Mobile: Sticky top bar + Bottom Nav (handled in layout)
 * Desktop: Standard header
 */
export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const { user } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Pages that have a dark hero section, requiring white navbar text
  const isDarkPage = [].includes(pathname as never)

  // Navigation links
  const navLinks = [
    { href: '/courses', label: t('nav.courses') },
    { href: '/live-classes', label: t('nav.liveClasses') },
    { href: '/#how-it-works', label: t('nav.howItWorks') },
    { href: '/#pricing', label: t('nav.pricing') },
    { href: '/about', label: t('nav.about') },
    { href: '/blog', label: t('nav.blog') || 'Blog' },

  ]

  // Handle scroll for sticky navbar style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  // Handle language change
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    setIsLangMenuOpen(false)
  }

  // Determine text color based on state
  const textColorClass = isScrolled ? 'text-primary-600' : (isDarkPage ? 'text-white/90 hover:text-white' : 'text-primary-600')
  const logoClass = isScrolled ? '' : (isDarkPage ? 'brightness-0 invert' : '')
  const langButtonClass = isScrolled
    ? 'text-primary-600 bg-white/50 hover:bg-white hover:border-white/50'
    : (isDarkPage
      ? 'text-white bg-white/10 hover:bg-white/20 border-white/20 hover:border-white/40'
      : 'text-primary-600 bg-white/50 hover:bg-white border-transparent hover:border-white/50')

  // Hide Navbar on dashboard pages (usually handled by dashboard layout, but good safety)
  if (pathname.startsWith('/dashboard')) {
    return null
  }

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 start-0 end-0 z-50 transition-all duration-300',
          isScrolled || pathname === '/checkout' || pathname === '/live-classes'
            ? 'bg-surface-glass/95 backdrop-blur-md shadow-sm pt-0 pb-2'
            : 'bg-transparent pt-0 pb-4'
        )}
      >
        {/* Top Banner primarily for Desktop or very important announcements */}
        <div className="hidden lg:block">
          <TopBanner />
        </div>

        <nav className="container-custom relative z-[70]">
          <div className="flex items-center justify-between h-[50px] lg:h-[60px]">
            {/* Logo */}
            <Link href="/" className="flex items-center group relative z-50">
              <Image
                src="/images/lingova-logo.png"
                alt="Lingova"
                width={140}
                height={40}
                className={clsx("h-10 md:h-14 w-auto object-contain transition-all duration-300", logoClass)}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className={clsx(
              "hidden lg:flex items-center gap-1 px-4 py-2 rounded-2xl border shadow-soft transition-all duration-300",
              isScrolled
                ? "bg-surface-glass-strong/50 backdrop-blur-sm border-white/20"
                : (isDarkPage ? "bg-white/10 backdrop-blur-md border-white/10" : "bg-surface-glass-strong/50 backdrop-blur-sm border-white/20")
            )}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "px-4 py-2 font-medium text-sm transition-all duration-200 rounded-full",
                    textColorClass,
                    isDarkPage && !isScrolled ? "hover:bg-white/20" : "hover:bg-white/50 hover:text-accent"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className={clsx(
                    "flex items-center gap-2 px-3 py-2 transition-colors rounded-full border backdrop-blur-sm active-scale",
                    langButtonClass
                  )}
                  aria-label={t('nav.aria.changeLanguage')}
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">{language}</span>
                </button>

                {/* Language Dropdown */}
                {isLangMenuOpen && (
                  <div className="absolute top-full end-0 mt-2 card-glass p-2 min-w-[140px] animate-fade-in-up">
                    {(Object.keys(languageNames) as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageChange(lang)}
                        className={clsx(
                          'w-full px-4 py-2 text-start rounded-soft text-sm transition-all',
                          language === lang
                            ? 'bg-accent/10 text-accent font-medium'
                            : 'text-primary-600 hover:bg-gray-50'
                        )}
                      >
                        {languageNames[lang]}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {mounted && user ? (
                <Link href="/dashboard">
                  <Button
                    as="div"
                    variant="primary"
                    size="sm"
                    className="shadow-lg shadow-accent/20"
                  >
                    {t('nav.dashboard') || "Dashboard"}
                  </Button>
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={clsx(
                      "font-medium transition-colors text-sm",
                      textColorClass
                    )}
                  >
                    {t('nav.login')}
                  </Link>

                  <Link href="/checkout">
                    <Button
                      as="div"
                      variant="primary"
                      size="sm"
                      className="shadow-lg shadow-accent/20"
                    >
                      {t('nav.startLearning')}
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button - Minimal Hamburger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={clsx(
                "lg:hidden p-2 transition-colors relative z-50 rounded-full hover:bg-gray-100",
                isMenuOpen ? "text-primary-800" : (isScrolled ? "text-primary-800" : "text-primary-800")
              )}
              aria-label={t('nav.aria.toggleMenu')}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer (Side Slide or Full Screen) */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-surface-light transform transition-transform duration-300 ease-in-out lg:hidden",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full pt-24 px-6 pb-20 overflow-y-auto">

          {/* Mobile Actions (Login/Signup if not logged in) */}
          {!user && (
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Link href="/login" onClick={handleLinkClick}>
                <Button variant="outline" fullWidth className="h-12 border-gray-200">
                  <LogIn className="w-4 h-4 mr-2" />
                  {t('nav.login')}
                </Button>
              </Link>
              <Link href="/checkout" onClick={handleLinkClick}>
                <Button variant="primary" fullWidth className="h-12 shadow-lg shadow-accent/20">
                  {t('nav.startLearning')}
                </Button>
              </Link>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Menu</h3>
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between px-4 py-4 text-lg font-medium text-primary-900 border-b border-gray-50 hover:bg-gray-50 rounded-xl transition-colors animate-fade-in-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
            {mounted && user && (
              <Link
                href="/dashboard"
                onClick={handleLinkClick}
                className="flex items-center justify-between px-4 py-4 text-lg font-medium text-primary-900 border-b border-gray-50 hover:bg-gray-50 rounded-xl transition-colors animate-fade-in-up"
                style={{ animationDelay: `${navLinks.length * 50}ms` }}
              >
                {t('nav.dashboard')}
              </Link>
            )}
          </div>

          <div className="mt-8">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Language</h3>
            <div className="flex flex-wrap gap-3">
              {(Object.keys(languageNames) as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  className={clsx(
                    'px-4 py-2 rounded-full text-sm font-medium transition-colors border',
                    language === lang
                      ? 'bg-accent text-white border-accent'
                      : 'bg-white text-primary-600 border-gray-200 hover:border-accent/50'
                  )}
                >
                  {languageNames[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
