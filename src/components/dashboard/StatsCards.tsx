"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Flame, Target, Zap, Award } from "lucide-react";

interface StatsCardsProps {
    stats: {
        streak: number;
        todayMinutes: number;
        goalMinutes: number;
        xp: number;
        level: string;
    };
}

export default function StatsCards({ stats }: StatsCardsProps) {
    const { t } = useLanguage();

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-1 transition-transform cursor-default">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 mb-2">
                    <Flame className="w-5 h-5 fill-current" />
                </div>
                <span className="text-2xl font-bold text-primary-900">{stats.streak}</span>
                <span className="text-xs text-primary-400 font-medium uppercase tracking-wide">{t('dashboard.streakLabel') || 'Day Streak'}</span>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-1 transition-transform cursor-default">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-2">
                    <Target className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-primary-900">{stats.todayMinutes}/{stats.goalMinutes}</span>
                <span className="text-xs text-primary-400 font-medium uppercase tracking-wide">{t('dashboard.dailyGoal') || 'Daily Goal'}</span>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-1 transition-transform cursor-default">
                <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-500 mb-2">
                    <Zap className="w-5 h-5 fill-current" />
                </div>
                <span className="text-2xl font-bold text-primary-900">Top 5%</span>
                <span className="text-xs text-primary-400 font-medium uppercase tracking-wide">{t('dashboard.leagueRank') || 'League Rank'}</span>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-1 transition-transform cursor-default">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-2">
                    <Award className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-primary-900">12</span>
                <span className="text-xs text-primary-400 font-medium uppercase tracking-wide">{t('dashboard.badges') || 'Badges'}</span>
            </div>
        </div>
    );
}
