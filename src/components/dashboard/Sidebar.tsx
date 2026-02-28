'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { clsx } from "clsx";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import {
    LayoutDashboard,
    BookOpen,
    Video,
    BarChart3,
    Award,
    MessageSquare,
    Settings,
    LogOut,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
    const pathname = usePathname();
    const { t } = useLanguage();
    const { logout } = useAuth();
    // Mobile menu state handled by BottomNav/TopNav interactions, Sidebar is purely desktop now
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { href: "/dashboard", label: t('nav.dashboard') || "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/courses", label: t('nav.myCourses') || "My Courses", icon: BookOpen },
        { href: "/dashboard/live-classes", label: t('nav.liveClasses') || "Live Classes", icon: Video },
        { href: "/dashboard/progress", label: t('dashboard.progress') || "Progress", icon: BarChart3 },
        { href: "/dashboard/certificates", label: t('dashboard.certificates') || "Certificates", icon: Award },
        { href: "/dashboard/messages", label: t('dashboard.messages') || "Messages", icon: MessageSquare },
        { href: "/dashboard/settings", label: t('nav.settings') || "Settings", icon: Settings },
    ];

    return (
        <>
            {/* Sidebar Container - Hidden on Mobile, Fixed on Desktop */}
            <aside
                className={clsx(
                    "fixed top-0 left-0 z-40 h-screen w-72 bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out lg:translate-x-0 hidden lg:flex flex-col",
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Logo Area */}
                    <div className="h-24 flex items-center px-8">
                        <Link href="/dashboard" className="flex items-center gap-2">
                            <Image
                                src="/images/lingova-logo.png"
                                alt="Lingova"
                                width={160}
                                height={45}
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5 scrollbar-hide">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={clsx(
                                        "flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 group relative overflow-hidden",
                                        isActive
                                            ? "bg-primary-50 text-primary-900"
                                            : "text-gray-500 hover:bg-gray-50 hover:text-primary-700"
                                    )}
                                >
                                    {isActive && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-accent rounded-r-full" />
                                    )}
                                    <Icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "text-accent" : "text-gray-400 group-hover:text-primary-500"} />
                                    <span className={isActive ? "ml-1" : ""}>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Logout Section */}
                    <div className="p-6 border-t border-gray-50">
                        <button
                            onClick={() => logout()}
                            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-2xl text-sm font-bold text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors group"
                        >
                            <LogOut size={20} className="group-hover:text-red-500 transition-colors" />
                            <span>{t('nav.logout') || "Sign Out"}</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
