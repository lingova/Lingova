"use client";

import { useLanguage } from "@/context/LanguageContext";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface UpcomingClassProps {
    session: {
        title: string;
        time: string;
        instructor: string;
        isToday: boolean;
    };
}

export default function UpcomingClass({ session }: UpcomingClassProps) {
    const { t } = useLanguage();

    return (
        <Card className="border border-red-100 bg-red-50/30">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-red-500 uppercase tracking-wider">{t('dashboard.upcoming') || 'Upcoming'}</span>
            </div>
            <h3 className="font-bold text-primary-900 mb-1">{session.title}</h3>
            <p className="text-xs text-primary-500 mb-4">
                {session.isToday ? 'Today' : 'Tomorrow'}, {session.time} • {session.instructor}
            </p>
            <Button fullWidth size="sm" variant="outline" className="bg-white border-red-200 text-red-600 hover:bg-red-50">
                {t('dashboard.joinWaiting') || 'Join Waiting Room'}
            </Button>
        </Card>
    );
}
