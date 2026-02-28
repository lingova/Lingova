'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Youtube, Linkedin, Twitter, ShieldCheck } from 'lucide-react'
import { useLanguage, Language, languageNames } from '@/context/LanguageContext'

/**
 * Footer Component
 * Refined to match Lingoda-style dark navy aesthetic.
 * Larger logo + Updated Mission Text.
 */
export default function Footer() {
  const { language, setLanguage, t } = useLanguage()

  // Footer navigation structure
  const footerLinks = {
    company: [
      { href: '/about', label: t('nav.about') },
      { href: '/careers', label: t('footer.links.careers') },
      { href: '/press', label: t('footer.links.press') },
      { href: '/contact', label: t('footer.links.contact') },
      { href: '/partners', label: t('footer.links.partners') },
    ],
    resources: [
      { href: '/courses', label: t('nav.courses') },
      { href: '/live-classes', label: t('nav.liveClasses') },
      { href: '/blog', label: t('footer.links.blog') },
      { href: '/placement-test', label: t('footer.links.placementTest') },
      { href: '/methodology', label: t('footer.links.methodology') },
    ],
    support: [
      { href: '/help-center', label: t('footer.links.help') },
      { href: '/faq', label: t('footer.links.faq') },
      { href: '/community', label: t('footer.links.community') },
      { href: '/feedback', label: t('footer.links.feedback') },
      { href: '/security', label: t('footer.links.security') },
    ],
  }

  return (
    <footer className="bg-primary-900 text-slate-300 pt-20 pb-10 relative overflow-hidden font-sans border-t border-white/5">
      {/* Background & Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Solid Deep Navy Background */}
        <div className="absolute inset-0 bg-primary-900" />

        {/* Subtle, soft lighting effect */}
        <div className="absolute top-0 end-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />

        {/* Mesh Gradient Bottom Left */}
        <div className="absolute bottom-0 start-0 w-[600px] h-[600px] bg-primary-800/20 rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />

        {/* Animated Gradient Line Top */}
        <div className="absolute top-0 start-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Column (Left) */}
          <div className="lg:col-span-5 flex flex-col items-start px-2">
            <Link href="/" className="inline-block mb-8 group">
              <Image
                src="/images/lingova-logo.png"
                alt="Lingova"
                width={200}
                height={60}
                className="h-14 md:h-16 w-auto object-contain brightness-0 invert opacity-100 transition-opacity"
              />
            </Link>

            <p className="text-blue-100/90 text-[15px] leading-relaxed mb-8 max-w-sm font-light">
              {t('footer.mission')}
            </p>

            {/* Language Switcher - Pill Style */}
            <div className="flex flex-wrap gap-2 mb-8">
              {(Object.keys(languageNames) as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${language === lang
                    ? 'bg-white text-[#0B1221] shadow-md transform scale-105'
                    : 'bg-white/5 text-blue-100/80 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                >
                  {languageNames[lang]}
                </button>
              ))}
            </div>

            {/* Social Media Links */}
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "https://www.instagram.com/lingova_official/" },
                { icon: Twitter, href: "https://x.com/lingovaofficial" },
                { icon: Youtube, href: "https://www.youtube.com/@lingova_official" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/110668161" },
                {
                  icon: ({ size, strokeWidth }: { size: number; strokeWidth: number }) => (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={size}
                      height={size}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={strokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tiktok"
                    >
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  ),
                  href: "https://www.tiktok.com/@lingova_official"
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-blue-100 hover:text-white hover:bg-white/10 hover:scale-110 active:scale-95 transition-all duration-300 border border-white/5"
                >
                  <social.icon size={18} strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns (Right) - Clean Grid Layout */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            {/* Company Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 tracking-tight">
                {t('footer.company')}
              </h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-blue-100/70 hover:text-white transition-colors text-sm font-medium inline-block hover:translate-x-1 duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 tracking-tight">
                {t('footer.resources')}
              </h4>
              <ul className="space-y-4">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-blue-100/70 hover:text-white transition-colors text-sm font-medium inline-block hover:translate-x-1 duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 tracking-tight">
                {t('footer.support')}
              </h4>
              <ul className="space-y-4">
                {footerLinks.support.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-blue-100/70 hover:text-white transition-colors text-sm font-medium inline-block hover:translate-x-1 duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5">
          <p className="text-blue-200/50 text-xs md:text-sm order-3 md:order-1">
            {t('footer.rights')}
          </p>

          <div className="flex gap-8 order-2 md:order-2">
            <Link href="/privacy" className="text-blue-200/60 hover:text-white text-xs md:text-sm transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link href="/terms" className="text-blue-200/60 hover:text-white text-xs md:text-sm transition-colors">
              {t('footer.terms')}
            </Link>
            <Link href="/refund" className="text-blue-200/60 hover:text-white text-xs md:text-sm transition-colors">
              {t('footer.refundPolicy')}
            </Link>
          </div>

          <div className="flex items-center gap-3 order-1 md:order-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wide">Secure</span>
            </div>
            <div className="flex items-center gap-2 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
              <Image src="/images/visa.png" alt="Visa" width={32} height={20} className="h-4 w-auto drop-shadow-sm" />
              <Image src="/images/card.png" alt="Mastercard" width={32} height={20} className="h-4 w-auto drop-shadow-sm" />
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}
