'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BookOpen, LayoutDashboard, Menu, User } from 'lucide-react'
import { clsx } from 'clsx'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'

export default function BottomNav() {
    const pathname = usePathname()
    const { user } = useAuth()
    const { t } = useLanguage()

    // Hide on desktop
    // Also hide if not mounted yet to avoid hydration mismatch (handled by parent logic usually, but robust here)

    const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`)

    const navItems = [
        {
            label: t('nav.home') || 'Home',
            href: '/',
            icon: Home,
            exact: true
        },
        {
            label: t('nav.courses') || 'Courses',
            href: '/courses',
            icon: BookOpen,
            exact: false
        },
        {
            label: t('nav.dashboard') || 'Dashboard',
            href: '/dashboard',
            icon: LayoutDashboard,
            exact: false
        },
        {
            label: user ? (t('nav.profile') || 'Profile') : (t('nav.login') || 'Log In'),
            href: user ? '/profile' : '/login',
            icon: user ? User : Menu,
            exact: false
        }
    ]

    // Don't show on dashboard if the dashboard has its own sidebar (usually), 
    // but requested design says "Dashboard" is part of bottom nav.
    // We can show it everywhere on mobile to give "App-like" feel.

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe lg:hidden">
            <div className="flex items-center justify-around h-16 px-2">
                {navItems.map((item) => {
                    const active = item.exact
                        ? pathname === item.href
                        : pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/')

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-label={item.label as string}
                            aria-current={active ? 'page' : undefined}
                            className={clsx(
                                "flex flex-col items-center justify-center w-full h-full gap-1 transition-all duration-200 tap-target active-scale",
                                active ? "text-accent" : "text-gray-400 hover:text-primary-600"
                            )}
                        >
                            <item.icon
                                className={clsx(
                                    "w-6 h-6 transition-transform",
                                    active ? "scale-110" : "scale-100"
                                )}
                                strokeWidth={active ? 2.5 : 2}
                            />
                            <span className="text-[10px] font-medium tracking-wide">
                                {item.label}
                            </span>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}
