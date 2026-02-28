"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebaseClient';
import { doc, getDoc } from 'firebase/firestore';
import Card from '@/components/ui/Card';
import Link from 'next/link';

// Modular Components
import WelcomeHeader from '@/components/dashboard/WelcomeHeader';
import StatsCards from '@/components/dashboard/StatsCards';
import ActiveCourseCard from '@/components/dashboard/ActiveCourseCard';
import UpcomingClass from '@/components/dashboard/UpcomingClass';

// Lazy load the chart component
const ActivityChart = dynamic(() => import('./ActivityChart'), {
    loading: () => <div className="h-64 bg-gray-50 rounded-2xl animate-pulse" />,
    ssr: false
});

export default function DashboardContent() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [userProfile, setUserProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUserData() {
            if (user?.uid) {
                try {
                    const docRef = doc(db, 'users', user.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setUserProfile(docSnap.data());
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        }
        fetchUserData();
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen bg-transparent flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    // Combine Auth data with Firestore data (with fallbacks)
    const stats = {
        streak: userProfile?.streak || 12,
        todayMinutes: 45, // Mocked
        goalMinutes: 60,  // Mocked
        xp: userProfile?.xp || 2450,
        level: userProfile?.level || 'B1 Intermediate',
    };

    // Mock Activity Data (Last 7 days)
    const activityData = [45, 60, 30, 0, 90, 45, 60];
    const maxActivity = Math.max(...activityData);

    const achievements = [
        { title: '7 Day Streak', icon: '🔥', date: '2 days ago', color: 'bg-orange-100 text-orange-600' },
        { title: 'Grammar Master', icon: '📝', date: '1 week ago', color: 'bg-blue-100 text-blue-600' },
        { title: 'Early Bird', icon: '🌅', date: '2 weeks ago', color: 'bg-yellow-100 text-yellow-600' },
    ];

    const currentCourse = {
        title: "English B1: Business",
        level: "B1 Intermediate",
        currentLesson: "Lesson 15: Negotiating Deals & Contracts",
        progress: 65,
        color: "bg-primary-900"
    };

    const upcomingSession = {
        title: "Business Conversation",
        time: "18:00",
        instructor: "Sarah Mitchell",
        isToday: true
    };

    return (
        <div className="container-fluid pb-24 lg:pb-8">
            <WelcomeHeader userProfile={userProfile} />

            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left Main Column */}
                <div className="lg:col-span-8 space-y-6 lg:space-y-8">
                    {/* XP & Stats Overview */}
                    <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                        <div className="flex justify-between text-xs font-bold text-primary-600 mb-2">
                            <span>{t('dashboard.level') || 'Level'} {stats.level}</span>
                            <span>{stats.xp} / 3000 {t('dashboard.xp') || 'XP'}</span>
                        </div>
                        <div className="h-3 md:h-4 bg-gray-100 rounded-full overflow-hidden mb-6">
                            <div
                                className="h-full bg-gradient-to-r from-accent to-purple-500 rounded-full relative transition-all duration-1000 ease-out"
                                style={{ width: `${(stats.xp / 3000) * 100}%` }}
                            >
                                <div className="absolute top-0 right-0 bottom-0 w-full bg-gradient-to-l from-white/30 to-transparent" />
                            </div>
                        </div>

                        <StatsCards stats={stats} />
                    </div>

                    <ActiveCourseCard course={currentCourse} />

                    <div className="hidden md:block">
                        <ActivityChart data={activityData} max={maxActivity} />
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="lg:col-span-4 space-y-6 lg:space-y-8">
                    {/* Daily Challenge Widget */}
                    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-5 md:p-6 text-white shadow-lg relative overflow-hidden group">
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative z-10">
                            <h3 className="font-bold text-lg mb-2">{t('dashboard.dailyChallenge') || 'Daily Challenge'}</h3>
                            <p className="text-purple-100 text-sm mb-4">Complete 3 Listening Exercises</p>
                            <div className="flex justify-between items-center text-xs font-bold mb-2">
                                <span>1/3 Completed</span>
                                <span>+50 XP</span>
                            </div>
                            <div className="w-full bg-black/20 rounded-full h-1.5 overflow-hidden">
                                <div className="h-full bg-white rounded-full w-1/3" />
                            </div>
                        </div>
                    </div>

                    <UpcomingClass session={upcomingSession} />

                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-lg text-primary-900">{t('dashboard.achievements') || 'Achievements'}</h3>
                            <Link href="/dashboard/certificates" className="text-xs font-bold text-accent hover:underline">{t('dashboard.viewAll') || 'View All'}</Link>
                        </div>
                        <div className="space-y-4">
                            {achievements.map((achievement, i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-default">
                                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-lg md:text-xl ${achievement.color}`}>
                                        {achievement.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary-900 text-sm">{achievement.title}</h4>
                                        <p className="text-xs text-primary-400">Unlocked {achievement.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Mobile Only Activity Chart */}
                    <div className="md:hidden">
                        <ActivityChart data={activityData} max={maxActivity} />
                    </div>
                </div>
            </div>
        </div>
    );
}
