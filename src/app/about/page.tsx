'use client'

import React from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import Card from '@/components/ui/Card'
import { Target, Eye, Award, Users, Heart } from 'lucide-react'

/**
 * About Page
 * Institutional tone with mission, vision, and values
 */
export default function AboutPage() {
  const { t } = useLanguage()

  const values = [
    {
      icon: Award,
      title: t('aboutPage.values.quality'),
      description: t('aboutPage.values.quality.desc'),
    },
    {
      icon: Users,
      title: t('aboutPage.values.human'),
      description: t('aboutPage.values.human.desc'),
    },
    {
      icon: Heart,
      title: t('aboutPage.values.accessibility'),
      description: t('aboutPage.values.accessibility.desc'),
    },
  ]

  const stats = [
    { value: '10,000+', label: 'Active Learners' },
    { value: '50+', label: 'Expert Teachers' },
    { value: '3', label: 'Languages' },
    { value: '15+', label: 'Countries' },
  ]

  return (
    <div className="pt-[72px]">
      {/* Page Header */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-primary mb-6">
              {t('aboutPage.title')}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Lingova is an online language school built on one principle:
              language learning should be about real communication, not memorization.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-300 text-sm md:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Mission */}
            <div className="relative">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src="/images/bullseye.png"
                    alt="Mission"
                    width={32}
                    height={32}
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-primary mb-4">
                    {t('aboutPage.mission.title')}
                  </h2>
                </div>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed pl-0 lg:pl-18">
                {t('aboutPage.mission.description')}
              </p>
              <p className="text-gray-600 leading-relaxed mt-4 pl-0 lg:pl-18">
                We combine the structure of traditional language education with the
                accessibility of online learning and the power of human interaction.
                Our approach prepares you not just to pass tests, but to speak,
                understand, and connect in your new language.
              </p>
            </div>

            {/* Vision */}
            <div className="relative">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src="/images/vision.png"
                    alt="Vision"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-primary mb-4">
                    {t('aboutPage.vision.title')}
                  </h2>
                </div>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed pl-0 lg:pl-18">
                {t('aboutPage.vision.description')}
              </p>
              <p className="text-gray-600 leading-relaxed mt-4 pl-0 lg:pl-18">
                We envision a future where quality language education is accessible
                to anyone with an internet connection, where learning is personal
                yet scalable, and where every student can find the confidence to
                communicate across cultures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-primary mb-4">
              {t('aboutPage.values.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do at Lingova.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-primary text-center mb-8">
              Our Story
            </h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                Lingova was founded by a team of language educators and technology
                professionals who shared a common frustration: despite the abundance
                of language learning apps and resources, most learners still struggled
                to actually communicate in their new language.
              </p>
              <p className="mb-6">
                We realized that while apps excel at teaching vocabulary and grammar,
                they cannot replace the nuanced feedback and motivation that comes
                from human teachers. At the same time, traditional language schools
                often lack the flexibility and accessibility that modern learners need.
              </p>
              <p className="mb-6">
                Lingova bridges this gap. We combine structured, self-paced courses
                with live classes led by qualified teachers. Our students don&apos;t just
                learn about languages—they learn to use them in real conversations,
                with real people, for real communication.
              </p>
              <p>
                Based in Morocco and serving students worldwide, we&apos;re committed to
                making quality language education accessible to everyone, regardless
                of location or background.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section Placeholder */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-primary mb-4">
              Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
              We&apos;re a diverse team of educators, linguists, and technologists
              united by our passion for language learning.
            </p>

            {/* Team grid placeholder */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="text-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4" />
                  <p className="font-medium text-gray-800">Team Member</p>
                  <p className="text-sm text-gray-500">Position</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
