"use client";

import { useAuth } from "@/context/AuthContext";
import { useLanguage, Language, languageNames } from "@/context/LanguageContext";
import { Bell, Globe, Search, User, ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { clsx } from "clsx";

export default function DashboardTopNav() {
    const { user } = useAuth();
    const { language, setLanguage } = useLanguage();
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    return (
        <header className="h-16 md:h-24 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
            {/* Left Spacer (matches sidebar logic or breadcrumbs) */}
            <div className="flex items-center gap-4 flex-1">
                <div className="relative hidden md:block w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search for lessons, resources..."
                        className="pl-11 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm w-full focus:ring-2 focus:ring-primary-100 focus:bg-white transition-all outline-none text-primary-900 placeholder:text-gray-400 font-medium"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-5">

                {/* Language Switcher */}
                <div className="relative">
                    <button
                        onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                        className="p-2.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-wider"
                    >
                        <Globe size={18} />
                        <span className="hidden sm:inline-block">{language}</span>
                    </button>

                    {isLangMenuOpen && (
                        <div className="absolute top-full right-0 mt-3 w-48 bg-white rounded-2xl shadow-premium border border-gray-100 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                            <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest">Select Language</div>
                            {(Object.keys(languageNames) as Language[]).map((lang) => (
                                <button
                                    key={lang}
                                    onClick={() => {
                                        setLanguage(lang);
                                        setIsLangMenuOpen(false);
                                    }}
                                    className={clsx(
                                        "w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center justify-between transition-colors",
                                        language === lang ? "text-primary-700 font-bold bg-primary-50/50" : "text-gray-600 font-medium"
                                    )}
                                >
                                    {languageNames[lang]}
                                    {language === lang && <div className="w-2 h-2 rounded-full bg-accent" />}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Notifications */}
                <button className="p-2.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all relative">
                    <Bell size={20} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                </button>

                <div className="w-px h-10 bg-gray-100 mx-2" />

                {/* User Profile */}
                <div className="relative">
                    <button
                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                        className="flex items-center gap-3 hover:bg-gray-50 p-1.5 pr-4 rounded-full transition-all border border-transparent hover:border-gray-100"
                    >
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                            {user?.photoURL ? (
                                <Image
                                    src={user.photoURL}
                                    alt="User"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-primary-700 font-bold text-sm">
                                    {user?.email?.charAt(0).toUpperCase() || "U"}
                                </span>
                            )}
                        </div>
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-bold text-primary-900 leading-none mb-1">
                                {user?.displayName || "Student"}
                            </p>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <p className="text-xs text-primary-500 font-medium">B1 Intermediate</p>
                            </div>
                        </div>
                        <ChevronDown size={16} className={`text-gray-400 hidden md:block transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* User Dropdown could go here */}
                </div>
            </div>
        </header>
    );
}
