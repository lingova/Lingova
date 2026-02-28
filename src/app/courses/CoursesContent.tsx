'use client'

import React, { useState, useMemo } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import Card from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BookOpen, Clock, Users, ArrowRight, Search, GraduationCap } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

// Course data type, mock data, and component logic...
// (Moving the entire content of the previous courses/page.tsx here)

// Course data type
interface Course {
    id: string
    language: 'english' | 'french' | 'arabic'
    level: 'beginner' | 'intermediate' | 'advanced'
    title: string
    description: string
    lessons: number
    hours: number
    students: number
    flag: string
    progress: number
    image?: string
}

// Sample course data
const coursesData: Course[] = [
    {
        id: 'eng-a1',
        language: 'english',
        level: 'beginner',
        title: 'English Foundation',
        description: 'Master essential vocabulary and basic grammar for everyday conversations.',
        lessons: 24,
        hours: 36,
        students: 2450,
        flag: '/flags/uk.png',
        progress: 0,
        image: '/images/english-course.jpg'
    },
    {
        id: 'fr-a1',
        language: 'french',
        level: 'beginner',
        title: 'French Discovery',
        description: 'Begin your French adventure with pronunciation and essential phrases.',
        lessons: 24,
        hours: 36,
        students: 1980,
        flag: '/flags/france.png',
        progress: 0,
        image: '/images/french-course.jpg'
    },
    {
        id: 'ar-a1',
        language: 'arabic',
        level: 'beginner',
        title: 'Arabic Basics',
        description: 'Learn the Arabic alphabet and basic vocabulary for beginners.',
        lessons: 28,
        hours: 42,
        students: 1650,
        flag: '/flags/morocco.png',
        progress: 0,
        image: '/images/arabic-course.jpg'
    },
    {
        id: 'eng-b1',
        language: 'english',
        level: 'intermediate',
        title: 'English Business',
        description: 'Develop fluency in professional contexts with advanced grammar.',
        lessons: 32,
        hours: 48,
        students: 1560,
        flag: '/flags/uk.png',
        progress: 35,
        image: '/images/english-business.jpg'
    },
    {
        id: 'fr-b1',
        language: 'french',
        level: 'intermediate',
        title: 'French Intermediate',
        description: 'Communicate confidently in work and social situations.',
        lessons: 32,
        hours: 48,
        students: 1120,
        flag: '/flags/france.png',
        progress: 15,
        image: '/images/french-intermediate.jpg'
    },
    {
        id: 'eng-c1',
        language: 'english',
        level: 'advanced',
        title: 'English Mastery',
        description: 'Achieve near-native proficiency with sophisticated language use.',
        lessons: 40,
        hours: 60,
        students: 780,
        flag: '/flags/uk.png',
        progress: 80,
        image: '/images/english-mastery.jpg'
    },
]

export default function CoursesContent() {
    const { t } = useLanguage()
    const [activeTab, setActiveTab] = useState<'all' | 'english' | 'french' | 'arabic'>('all')
    const [searchQuery, setSearchQuery] = useState('')

    // Filtered courses
    const filteredCourses = useMemo(() => {
        return coursesData.filter((course) => {
            const matchesTab = activeTab === 'all' || course.language === activeTab
            const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description.toLowerCase().includes(searchQuery.toLowerCase())
            return matchesTab && matchesSearch
        })
    }, [activeTab, searchQuery])

    const tabs = [
        { id: 'all', label: 'All Courses', icon: null },
        {
            id: 'english',
            label: 'English',
            icon: <Image src="/images/uk-flag.png" alt="UK" width={20} height={20} className="w-5 h-5 object-cover rounded-full mr-2" />
        },
        {
            id: 'french',
            label: 'French',
            icon: <Image src="/images/fr-flag.png" alt="France" width={20} height={20} className="w-5 h-5 object-cover rounded-full mr-2" />
        },
        {
            id: 'arabic',
            label: 'Arabic',
            icon: <Image src="/images/ma-flag.png" alt="Arabic" width={20} height={20} className="w-5 h-5 object-cover rounded-full mr-2" />
        },
    ]

    return (
        <div className="min-h-screen bg-white pt-28 pb-12">
            {/* Header Section */}
            {/* Header Section */}
            <section className="relative py-32 overflow-hidden text-center flex items-center justify-center min-h-[400px]">
                {/* Hero Background Image */}
                <div className="absolute inset-0 z-0 select-none">
                    <Image
                        src="/images/courses-hero.png"
                        alt="Courses Hero"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    {/* Dark Overlay for Readability - Premium Gradient */}
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-black/20 to-black/60" />
                </div>

                <div className="container-custom relative z-10 text-center text-white max-w-4xl mx-auto pt-10">
                    <h1 className="font-display font-extra-bold text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-2xl text-white">
                        Explore Premium Courses
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-100 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow-lg">
                        Curated learning paths designed by expert linguists. Choose your language and start your journey to fluency.
                    </p>
                </div>
            </section>

            {/* Filter & Search Bar */}
            <div className="sticky top-[72px] z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all">
                <div className="container-custom py-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Tabs */}
                        <div className="flex p-1 bg-gray-100 rounded-full">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center ${activeTab === tab.id
                                        ? 'bg-white text-primary-900 shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    {tab.icon}
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative w-full md:w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Course Grid */}
            <section className="container-custom py-12">
                {filteredCourses.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCourses.map((course) => (
                            <div key={course.id} className="group">
                                <Card
                                    hoverable
                                    className="h-full flex flex-col border border-gray-100 bg-white overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-elevated"
                                    padding="none"
                                >
                                    {/* Card Header Image/Gradient */}
                                    <div className={`h-40 relative overflow-hidden ${!course.image ? (course.language === 'english' ? 'bg-gradient-to-br from-blue-600 to-indigo-700' :
                                        course.language === 'french' ? 'bg-gradient-to-br from-rose-500 to-pink-600' :
                                            'bg-gradient-to-br from-emerald-500 to-teal-600') : ''
                                        }`}>
                                        {course.image && (
                                            <Image
                                                src={course.image}
                                                alt={course.title}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-black/10" />
                                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-white/20">
                                            {course.level}
                                        </div>
                                        <div className="absolute -bottom-6 left-6 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center overflow-hidden border-4 border-white">
                                            <Image
                                                src={course.flag}
                                                alt={course.language}
                                                width={64}
                                                height={64}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="pt-10 px-6 pb-6 flex-grow flex flex-col">
                                        <h3 className="font-display font-bold text-xl text-gray-900 mb-2 group-hover:text-accent transition-colors">
                                            {course.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                                            {course.description}
                                        </p>

                                        {/* Meta Stats */}
                                        <div className="grid grid-cols-2 gap-4 mb-6 border-t border-gray-50 pt-4">
                                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                <BookOpen className="w-4 h-4 text-accent/70" />
                                                <span>{course.lessons} Lessons</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                <Clock className="w-4 h-4 text-accent/70" />
                                                <span>{course.hours} Hours</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                <Users className="w-4 h-4 text-accent/70" />
                                                <span>{course.students} Students</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                <GraduationCap className="w-4 h-4 text-accent/70" />
                                                <span>Certificate</span>
                                            </div>
                                        </div>

                                        {/* Progress (if started) or CTA */}
                                        <div className="mt-auto">
                                            {course.progress > 0 ? (
                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-xs font-semibold text-gray-600">
                                                        <span>Your Progress</span>
                                                        <span className="text-accent">{course.progress}%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                                        <div className="bg-accent h-full rounded-full transition-all duration-1000" style={{ width: `${course.progress}%` }} />
                                                    </div>
                                                    <Button variant="primary" fullWidth size="sm" className="mt-4">Continue Learning</Button>
                                                </div>
                                            ) : (
                                                <Button
                                                    variant="outline"
                                                    fullWidth
                                                    size="sm"
                                                    rightIcon={<ArrowRight className="w-4 h-4" />}
                                                    className="group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300"
                                                >
                                                    View Syllabus
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <Search className="w-8 h-8 text-gray-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">No courses found</h3>
                        <p className="text-gray-500 text-sm">Try adjusting your filters or search term.</p>
                        <button
                            onClick={() => { setActiveTab('all'); setSearchQuery('') }}
                            className="mt-4 text-accent hover:underline text-sm font-medium"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </section>
        </div>
    )
}
