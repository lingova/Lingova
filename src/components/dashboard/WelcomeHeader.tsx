"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Award, User as UserIcon, Edit, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface WelcomeHeaderProps {
    userProfile: any;
}

export default function WelcomeHeader({ userProfile }: WelcomeHeaderProps) {
    const { t } = useLanguage();
    const { user, logout } = useAuth();

    const displayUser = {
        name: user?.displayName || userProfile?.displayName || 'Student',
        email: user?.email || '',
        photoURL: user?.photoURL || userProfile?.photoURL,
        membership: userProfile?.membership || 'Free Plan',
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6 w-full md:w-auto">
                <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden border-2 border-primary-200">
                    {displayUser.photoURL ? (
                        <Image
                            src={displayUser.photoURL}
                            alt={displayUser.name}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <UserIcon className="w-10 h-10 text-primary-400" />
                    )}
                </div>
                <div>
                    <h1 className="font-display font-bold text-2xl text-primary-900">
                        {t('dashboard.welcomeBack')} {displayUser.name}! 👋
                    </h1>
                    <p className="text-primary-500 text-sm mb-1">{displayUser.email}</p>
                    <div className="inline-flex items-center gap-2 px-2 py-1 bg-primary-50 text-primary-600 text-xs font-bold uppercase tracking-wider rounded-md">
                        <Award className="w-3 h-3" />
                        {displayUser.membership}
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 w-full md:w-auto justify-end">
                <Button size="sm" variant="outline" leftIcon={<Edit className="w-4 h-4" />}>
                    Edit Profile
                </Button>
                <Link href="/dashboard/settings">
                    <Button size="sm" variant="outline" leftIcon={<Settings className="w-4 h-4" />}>
                        Settings
                    </Button>
                </Link>
                <Button
                    size="sm"
                    variant="ghost"
                    className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
                    leftIcon={<LogOut className="w-4 h-4" />}
                    onClick={() => logout()}
                >
                    Logout
                </Button>
            </div>
        </div>
    );
}
