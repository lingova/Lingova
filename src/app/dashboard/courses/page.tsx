"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import CourseFilters from "@/components/dashboard/CourseFilters";
import EnrolledCourseCard from "@/components/dashboard/EnrolledCourseCard";
import { Search } from "lucide-react";

export default function MyCoursesPage() {
    const { t } = useLanguage();
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Mock Data
    const courses = [
        {
            id: 'c1',
            title: "English B1: Business",
            level: "B1 Intermediate",
            progress: 65,
            totalLessons: 20,
            completedLessons: 13,
            image: "/images/hero-image.jpg", // Using existing image for mock
            status: 'in-progress' as const,
            lastAccessed: "2 days ago"
        },
        {
            id: 'c2',
            title: "Travel English Essentials",
            level: "A2 Elementary",
            progress: 100,
            totalLessons: 12,
            completedLessons: 12,
            image: "/images/hero-image.jpg",
            status: 'completed' as const,
            lastAccessed: "1 month ago"
        },
        {
            id: 'c3',
            title: "Advanced Grammar Mastery",
            level: "C1 Advanced",
            progress: 12,
            totalLessons: 30,
            completedLessons: 4,
            image: "/images/hero-image.jpg",
            status: 'in-progress' as const,
            lastAccessed: "1 week ago"
        },
        {
            id: 'c4',
            title: "Pronunciation Workshop",
            level: "All Levels",
            progress: 0,
            totalLessons: 8,
            completedLessons: 0,
            image: "/images/hero-image.jpg",
            status: 'not-started' as const,
            lastAccessed: "Never"
        }
    ];

    const filteredCourses = courses.filter(course => {
        const matchesFilter = filter === 'all'
            ? true
            : filter === 'completed'
                ? course.status === 'completed'
                : course.status !== 'completed';

        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    return (
        <div className="container-fluid pb-12">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-primary-900 mb-2">
                        {t('nav.myCourses') || 'My Courses'}
                    </h1>
                    <p className="text-gray-500">Manage your learning and track your progress.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder={t('dashboard.searchCourses') || "Search your courses..."}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm w-full sm:w-64 focus:ring-2 focus:ring-primary-100 focus:border-primary-300 transition-all outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="mb-8">
                <CourseFilters currentFilter={filter} onFilterChange={setFilter} />
            </div>

            {/* Grid */}
            {filteredCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredCourses.map(course => (
                        <EnrolledCourseCard key={course.id} course={course} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <Search className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">No courses found</h3>
                    <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                </div>
            )}
        </div>
    );
}
