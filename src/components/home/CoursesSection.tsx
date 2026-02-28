'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BookOpen, Clock, Users, GraduationCap } from 'lucide-react'
import Card from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'

export default function CoursesSection() {
  const { t } = useLanguage()

  const previewCourses = [
    {
      id: 'english-a1',
      language: 'english',
      title: t('courses.preview.english.title'),
      description: t('courses.preview.english.desc'),
      flag: '/flags/uk.png',
      level: 'A1',
      lessons: 20,
      hours: 30,
      students: '15k+',
      progress: 0,
      image: '/images/courses/the-uk-800x383.jpg',
    },
    {
      id: 'french-b2',
      language: 'french',
      title: t('courses.preview.french.title'),
      description: t('courses.preview.french.desc'),
      flag: '/flags/france.png',
      level: 'B2',
      lessons: 25,
      hours: 45,
      students: '8k+',
      progress: 65,
      image: '/images/courses/paris-france.jpg',
    },
    {
      id: 'arabic-c1',
      language: 'arabic',
      title: t('courses.preview.arabic.title'),
      description: t('courses.preview.arabic.desc'),
      flag: '/flags/morocco.png',
      level: 'C1',
      lessons: 30,
      hours: 60,
      students: '12k+',
      progress: 88,
      image: '/images/courses/arabic-c1.jpg',
    },
  ];

  return (
    <section className="py-12 md:py-24 bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-2 block">{t('courses.curriculum')}</span>
            <h2 className="font-display font-bold text-4xl text-primary-900 mb-4">
              {t('courses.popular.title')}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              {t('courses.popular.subtitle')}
            </p>
          </div>
          <Link href="/courses">
            <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
              {t('courses.viewAll')}
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewCourses.map((course) => (
            <div key={course.id} className="group h-full">
              <Card
                hoverable
                className="h-full flex flex-col border border-primary-100 bg-white overflow-hidden transition-all duration-300 group-hover:shadow-premium group-hover:-translate-y-1 rounded-2xl"
                padding="none"
              >
                {/* Card Header Image/Gradient */}
                <div className={`h-48 relative overflow-hidden ${!course.image ? (course.language === 'english' ? 'bg-gradient-to-br from-primary-800 to-primary-900' :
                  course.language === 'french' ? 'bg-gradient-to-br from-primary-700 to-primary-800' :
                    'bg-gradient-to-br from-primary-600 to-primary-700') : ''
                  }`}>
                  {course.image && (
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  {/* Subtle Overlay */}
                  <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-primary-900/0 transition-colors duration-500" />

                  <div className="absolute top-4 end-4 bg-white/90 backdrop-blur-sm text-primary-900 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm">
                    {course.level}
                  </div>

                  {/* Floating Icon/Flag */}
                  <div className="absolute -bottom-6 start-6 w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center overflow-hidden border border-gray-100">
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
                <div className="pt-10 px-8 pb-8 flex-grow flex flex-col">
                  <h3 className="font-display font-bold text-xl text-primary-900 mb-3 group-hover:text-accent transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-primary-600 text-sm mb-6 line-clamp-2 leading-relaxed font-normal">
                    {course.description}
                  </p>

                  {/* Meta Stats */}
                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-8 border-t border-primary-50 pt-5">
                    <div className="flex items-center gap-2 text-xs text-primary-500 font-medium">
                      <BookOpen className="w-4 h-4 text-primary-400" />
                      <span>{course.lessons} {t('courses.metrics.lessons')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-primary-500 font-medium">
                      <Clock className="w-4 h-4 text-primary-400" />
                      <span>{course.hours} {t('courses.metrics.hours')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-primary-500 font-medium">
                      <Users className="w-4 h-4 text-primary-400" />
                      <span>{course.students} {t('courses.metrics.students')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-primary-500 font-medium">
                      <GraduationCap className="w-4 h-4 text-primary-400" />
                      <span>{t('courses.metrics.certified')}</span>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Button
                      variant="outline"
                      fullWidth
                      size="sm"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      className="rounded-xl border-primary-200 text-primary-700 hover:bg-primary-50 hover:border-primary-300 font-bold text-sm"
                    >
                      {t('courses.viewSyllabus')}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
