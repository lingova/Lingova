"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import { Play } from "lucide-react";

interface ActiveCourseCardProps {
    course: {
        title: string;
        level: string;
        currentLesson: string;
        progress: number;
        color: string;
    };
}

export default function ActiveCourseCard({ course }: ActiveCourseCardProps) {
    const { t } = useLanguage();

    return (
        <div className="bg-primary-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 group-hover:opacity-80 transition-opacity" />

            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-grow">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        {t('dashboard.inProgress') || 'In Progress'}
                    </div>
                    <h2 className="font-display font-bold text-3xl mb-2">{course.title}</h2>
                    <p className="text-primary-200 mb-6">{course.currentLesson}</p>

                    <Button variant="primary" size="lg" shadow leftIcon={<Play className="w-5 h-5 fill-current" />}>
                        {t('dashboard.continueLesson') || 'Continue Lesson'}
                    </Button>
                </div>

                {/* Progress Circle Chart */}
                <div className="relative w-32 h-32 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                        <circle
                            cx="64" cy="64" r="60"
                            fill="none"
                            stroke="#2F80ED"
                            strokeWidth="8"
                            strokeDasharray="377"
                            strokeDashoffset={377 - (377 * (course.progress / 100))}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold">{course.progress}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
