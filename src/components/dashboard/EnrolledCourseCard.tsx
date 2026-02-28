"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import { Play, Award, RotateCcw } from "lucide-react";
import Image from "next/image";

interface EnrolledCourseCardProps {
    course: {
        id: string;
        title: string;
        level: string;
        progress: number;
        totalLessons: number;
        completedLessons: number;
        image: string;
        status: 'in-progress' | 'completed' | 'not-started';
        lastAccessed: string;
    };
}

export default function EnrolledCourseCard({ course }: EnrolledCourseCardProps) {
    const { t } = useLanguage();

    return (
        <div className="group bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
            {/* Image / Header */}
            <div className="relative h-40 rounded-xl overflow-hidden mb-5">
                <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                    <span className="inline-block px-2 py-1 rounded-md bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                        {course.level}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="flex-grow">
                <h3 className="font-display font-bold text-lg text-primary-900 mb-2 line-clamp-1">
                    {course.title}
                </h3>

                <div className="flex justify-between items-center text-xs text-gray-500 mb-4 font-medium">
                    <span>{course.completedLessons}/{course.totalLessons} {t('dashboard.lessons') || 'Lessons'}</span>
                    <span>{course.progress}%</span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-6">
                    <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${course.status === 'completed' ? 'bg-green-500' : 'bg-primary-600'
                            }`}
                        style={{ width: `${course.progress}%` }}
                    />
                </div>
            </div>

            {/* Action */}
            <div className="pt-2">
                {course.status === 'completed' ? (
                    <Button
                        fullWidth
                        variant="outline"
                        leftIcon={<Award className="w-4 h-4" />}
                        className="border-green-200 text-green-600 hover:bg-green-50"
                    >
                        {t('dashboard.downloadCertificate') || 'Certificate'}
                    </Button>
                ) : course.status === 'not-started' ? (
                    <Button
                        fullWidth
                        variant="primary"
                        leftIcon={<Play className="w-4 h-4 fill-current" />}
                    >
                        {t('dashboard.startCourse') || 'Start Course'}
                    </Button>
                ) : (
                    <Button
                        fullWidth
                        variant="primary"
                        leftIcon={<Play className="w-4 h-4 fill-current" />}
                        className="shadow-lg shadow-primary-600/20"
                    >
                        {t('dashboard.continue') || 'Continue'}
                    </Button>
                )}
            </div>
        </div>
    );
}
