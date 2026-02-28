'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Supported languages
export type Language = 'en' | 'fr' | 'ar'

// Language direction mapping
export const languageDirection: Record<Language, 'ltr' | 'rtl'> = {
  en: 'ltr',
  fr: 'ltr',
  ar: 'rtl',
}

// Translations for Arabic (since file was truncated I will add a placeholder or rely on what's there if evident, but I see I need to be careful. The file view was truncated at line 800. I need to read the rest of the file to safely edit Arabic translations.)
// Wait, I should read the rest of the file first before editing Arabic to ensure I don't break it or miss the closing brace.


// Language names for display
export const languageNames: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
}

// Context type
interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  direction: 'ltr' | 'rtl'
  t: (key: string) => string
}

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.profile': 'Profile',
    'nav.courses': 'Courses',
    'nav.liveClasses': 'Live Classes',
    'nav.howItWorks': 'How It Works',
    'nav.pricing': 'Pricing',
    'nav.about': 'About',
    'nav.blog': 'Blog',
    'nav.login': 'Login',
    'nav.startLearning': 'Start Learning',
    'nav.dashboard': 'Dashboard',
    'nav.aria.changeLanguage': 'Change language',
    'nav.aria.toggleMenu': 'Toggle menu',
    'promo.topBanner': 'Limited Time Offer: Buy 6 months, get 1 month absolutely free 🎉',

    // Hero Section
    'hero.title.1': 'Master Languages',
    'hero.title.2.accent': 'for',
    'hero.title.2.text': 'Global',
    'hero.title.3': 'Success',
    'hero.subtitle': 'The premium online language institution. Structured curriculum, expert native teachers, and certified progress.',
    'hero.cta.primary': 'Start Your Journey',
    'hero.cta.secondary': 'Take Placement Test',
    'hero.trustedBadge': '#1 Trusted Language School',
    'hero.activeLearners': 'Active learners',
    'hero.studentRating': 'Student rating',
    'hero.badge.reserved': 'Reserved Seats',
    'hero.roles.0': 'Business professionals',
    'hero.roles.1': 'Travelers',
    'hero.roles.2': 'Students',

    // Trust Section
    'trust.title': 'Institutional Excellence',
    'trust.subtitle': 'Curriculum developed by linguists from top universities',
    'trust.educators': 'Taught by certified native experts',
    'trust.learners': 'Trusted by 10,000+ professionals worldwide',

    // About Section
    'about.title': 'We Are Lingova',
    'about.description': 'Lingova is an online language school built for real communication. We combine structured learning with live human interaction to help you actually speak and use your new language — not just study it.',
    'about.highlight': 'Real Communication',

    // Community Section
    'community.title': 'Join Our Global Community',
    'community.cta': 'Follow Us',

    // Custom Package Section
    'pricing.custom.title': 'Design Your Custom Learning Package',
    'pricing.custom.subtitle': 'Lingova offers a variety of packages at competitive prices, tailored to fit your goals and availability.',
    'pricing.custom.offer': 'Limited Time Offer: Buy 6 months, get 1 month absolutely free 🎉',
    'pricing.custom.duration': 'Package duration',
    'pricing.custom.sessions': 'Sessions per week',
    'pricing.custom.month': 'Month',
    'pricing.custom.sessionsUnit': 'Sessions',
    'pricing.custom.mostPopular': 'The most in demand',
    'pricing.custom.totalPrice': 'Total Price',
    'pricing.custom.startNow': 'Start Now',
    'pricing.custom.programFor': 'Program for',
    'pricing.custom.perWeek': 'Sessions per week',
    'pricing.custom.sessionLength': 'Sessions of 1h30min',

    // How It Works
    'howItWorks.title': 'How It Works',
    'howItWorks.learn.title': 'Learn with Structure',
    'howItWorks.learn.description': 'Follow our proven curriculum designed by language experts. Progress through clear levels with engaging lessons.',
    'howItWorks.practice.title': 'Practice with Teachers',
    'howItWorks.practice.description': 'Join live classes with qualified teachers. Get real-time feedback and practice speaking in a supportive environment.',
    'howItWorks.communicate.title': 'Communicate with Confidence',
    'howItWorks.communicate.description': 'Apply what you learn in real-world scenarios.',
    'howItWorks.cta': 'Test My Level',

    // Courses Section
    'courses.title': 'Explore Our Courses',
    'courses.subtitle': 'Choose from structured language programs designed for real communication',
    'courses.explore': 'Explore Course',
    'courses.english.title': 'English',
    'courses.english.description': 'Master global communication with comprehensive English courses from beginner to advanced.',
    'courses.french.title': 'French',
    'courses.french.description': 'Learn the language of diplomacy and culture with structured French programs.',
    'courses.arabic.title': 'Arabic',
    'courses.arabic.description': 'Discover Modern Standard Arabic and regional dialects with expert guidance.',

    // Live Classes Section
    // Live Classes Section
    'liveClasses.badge': 'Live classes',
    'liveClasses.headline.part1': 'Book your free trial',
    'liveClasses.headline.part2': 'Real Teachers. Real Conversation. Real Progress.',
    'liveClasses.description': '', // Removed description

    'liveClasses.whyChoose': 'Why Choose Lingova',
    'liveClasses.features.title': 'Everything you need to master a new language',
    'liveClasses.features.subtitle': 'Everything you need to master a new language effectively and enjoyably.',

    // Live Classes Features (New)
    'liveClasses.features.interactive.title': 'Fully Interactive Lessons',
    'liveClasses.features.interactive.desc': 'Real-time video exercises and live feedback.',
    'liveClasses.features.teachers.title': 'Certified Native Teachers',
    'liveClasses.features.teachers.desc': 'Expert instructors with proven teaching methods.',
    'liveClasses.features.flexible.title': 'Ultra-Flexible Scheduling',
    'liveClasses.features.flexible.desc': 'Morning, evening, and weekend slots to suit your timetable.',

    // Why Lingova
    'whyLingova.title': 'Why Lingova',
    'whyLingova.badge': 'Why Lingova?',
    'whyLingova.titleExtended': 'Why Choose Lingova To Learn Languages?',
    'whyLingova.communication': 'Real communication focus, not just vocabulary drills',
    'whyLingova.teachers': 'Teachers from around the world',
    'whyLingova.support': 'Multilingual support team available 24/7',
    'whyLingova.packages': 'Personalized educational packages suited to your needs',
    'whyLingova.interactive': 'Interactive sessions with specialized teachers',
    'whyLingova.flexible': 'Learn anytime, anywhere',
    'whyLingova.cta': 'Start Now',

    // Pricing Section
    'pricing.title': 'Simple, Transparent Pricing',
    'pricing.subtitle': 'Choose the plan that fits your learning goals',
    'pricing.free.title': 'Free Trial',
    'pricing.free.price': '0 MAD / $0',
    'pricing.free.period': '7 days',
    'pricing.free.features': 'Access to starter lessons,Limited course materials,Community forum access',
    'pricing.free.cta': 'Start Free Trial',
    'pricing.premium.title': 'Premium',
    'pricing.premium.price': '290 MAD / $29',
    'pricing.premium.period': '/month',
    'pricing.premium.features': 'Full course access,Progress tracking,Downloadable resources,Certificate of completion',
    'pricing.premium.cta': 'Get Premium',
    'pricing.live.title': 'Live Access',
    'pricing.live.price': '790 MAD / $79',
    'pricing.live.period': '/month',
    'pricing.live.features': 'Everything in Premium,Unlimited live classes,1-on-1 teacher sessions,Priority support',
    'pricing.live.cta': 'Get Live Access',
    'pricing.popular': 'Most Popular',

    // Final CTA
    'cta.title': 'Start Communicating with Confidence',
    'cta.subtitle': 'Join thousands of learners who are already speaking their new language.',
    'cta.button': 'Start Learning Today',

    // Footer
    'footer.slogan': 'Learn Languages for Real Communication',
    'footer.company': 'Company',
    'footer.resources': 'Resources',
    'footer.support': 'Support',
    'footer.rights': '© 2024 Lingova. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.refundPolicy': 'Refund Policy',
    'footer.terms': 'Terms of Service',
    'footer.mission': 'At Lingova, we empower learners worldwide to communicate confidently, embrace diverse cultures, and acquire the skills needed to thrive in a connected world.',

    // Footer Links
    'footer.links.careers': 'Careers',
    'footer.links.press': 'Press',
    'footer.links.contact': 'Contact',
    'footer.links.partners': 'Partners',
    'footer.links.blog': 'Blog',
    'footer.links.placementTest': 'Placement Test',
    'footer.links.methodology': 'Methodology',
    'footer.links.help': 'Help Center',
    'footer.links.faq': 'FAQ',
    'footer.links.community': 'Community',
    'footer.links.feedback': 'Feedback',
    'footer.links.security': 'Security',

    // Courses Preview
    'courses.popular.title': 'Popular Language Courses',
    'courses.popular.subtitle': 'Explore our most popular structured courses designed to take you from absolute beginner to fluency.',
    'courses.curriculum': 'Our Curriculum',
    'courses.viewSyllabus': 'View Syllabus',
    'courses.preview.english.title': 'English for Beginners (A1)',
    'courses.preview.english.desc': 'Start your English journey with foundational grammar and vocabulary.',
    'courses.preview.french.title': 'Intermediate French (B2)',
    'courses.preview.french.desc': 'Master complex sentence structures and engage in fluent conversations.',
    'courses.preview.arabic.title': 'Advanced Arabic (C1)',
    'courses.preview.arabic.desc': 'Dive deep into Arabic literature, culture, and advanced communication.',
    'courses.metrics.lessons': 'Lessons',
    'courses.metrics.hours': 'Hours',
    'courses.metrics.students': 'Students',
    'courses.metrics.certified': 'Certified',

    // Live Classes Section (Home)
    'liveClasses.section.title': 'Live Classes with Real Teachers',
    'liveClasses.section.subtitle': 'Experience immersive language learning with native speakers. Practice conversation, get instant feedback, and build confidence in a supportive environment.',
    'liveClasses.banner.join': 'Join 150+',
    'liveClasses.banner.liveNow': 'Live now',
    'liveClasses.feature.smallGroups': 'Small Group Sessions',
    'liveClasses.feature.smallGroups.desc': 'Max 6 students for personalized attention and feedback.',
    'liveClasses.feature.interactive': '60-Minute Interactive Lessons',
    'liveClasses.feature.interactive.desc': 'Structured speaking practice with real-time corrections.',
    'liveClasses.feature.flexible': 'Flexible Scheduling',
    'liveClasses.feature.flexible.desc': 'Book classes 24/7 that fit your busy lifestyle.',
    'liveClasses.cta': 'Start learning now',

    // Custom Package Section
    'customPackage.tag': 'Custom Learning Path',
    'customPackage.title': 'Build your perfect',
    'customPackage.title.highlight': 'Language Package',
    'customPackage.subtitle': "Select your goals and schedule. We'll tailor a curriculum that fits your life and maximizes your fluency.",
    'customPackage.vip.trigger.title': 'Private Lessons',
    'customPackage.vip.trigger.subtitle': 'Private Tutor',
    'customPackage.duration': 'Duration',
    'customPackage.sessions': 'Sessions',
    'customPackage.month': 'Month',
    'customPackage.sessionsUnit': 'Sessions/week',
    'customPackage.mostPopular': 'Most Popular',
    'customPackage.totalPrice': 'Total Price',
    'customPackage.programFor': 'Program for',
    'customPackage.perWeek': 'Sessions per week',
    'customPackage.sessionLength': '60 min / session',
    'customPackage.startNow': 'Start Now',
    'customPackage.vip.modal.title': 'VIP Package',
    'customPackage.vip.modal.trial': 'Try the first session',
    'customPackage.vip.modal.free': 'For Free',
    'customPackage.vip.feature.flexibility': 'Flexible Scheduling',
    'customPackage.vip.feature.personalized': 'Personalized Approach',
    'customPackage.vip.feature.tracking': 'Dedicated Tracking',
    'customPackage.vip.cta': 'Start Now',

    // Stats Section (Home)
    'stats.expertTutors': 'Expert Tutors',
    'stats.students': 'Students',
    'calendar.tuesday': 'Tuesday',
    'calendar.wednesday': 'Wednesday',
    'calendar.thursday': 'Thursday',
    'calendar.friday': 'Friday',
    'calendar.saturday': 'Saturday',
    'calendar.sunday': 'Sunday',

    // Blog Section
    'blog.badge': 'Our Blog',
    'blog.title': 'Latest from Lingova',
    'blog.subtitle': 'Practical grammar tips, cultural guides, and smart study hacks to accelerate your language journey.',
    'blog.viewAll': 'View All Articles',
    'blog.featured': 'Featured',
    'blog.search': 'Search articles...',
    'blog.readMore': 'Read More',
    'blog.newsletter.title': 'Join our learning community',
    'blog.newsletter.desc': 'Get the latest language tips, free resources, and exclusive offers delivered straight to your inbox.',
    'blog.newsletter.placeholder': 'Enter your email address',
    'blog.newsletter.button': 'Subscribe',
    'blog.newsletter.disclaimer': 'No spam, unsubscribe anytime.',

    // Stats Section (Home)

    // Courses Page
    'coursesPage.title': 'Our Courses',
    'coursesPage.subtitle': 'Discover structured language programs designed to help you communicate in real-world situations',
    'coursesPage.filter.language': 'Language',
    'coursesPage.filter.level': 'Level',
    'coursesPage.filter.all': 'All',
    'coursesPage.level.beginner': 'Beginner',
    'coursesPage.level.intermediate': 'Intermediate',
    'coursesPage.level.advanced': 'Advanced',
    'coursesPage.lessons': 'lessons',
    'coursesPage.hours': 'hours',

    // Live Classes Page
    'liveClassesPage.title': 'Live Classes',
    'liveClassesPage.subtitle': 'Learn with qualified teachers in real-time interactive sessions',
    'liveClassesPage.teachers.title': 'Meet Our Teachers',
    'liveClassesPage.schedule.title': 'Upcoming Classes',
    'liveClassesPage.book': 'Book Class',
    'liveClassesPage.viewProfile': 'View Profile',
    'liveClassesPage.header.tag': 'Live Learning',
    'liveClassesPage.header.title.start': 'Master languages with',
    'liveClassesPage.header.title.highlight': 'native experts',
    'liveClassesPage.header.subtitle': 'Join small group classes, practice real conversation, and get personalized feedback from certified teachers.',
    'liveClassesPage.header.findClass': 'Find a Class',
    'liveClassesPage.header.howItWorks': 'How it Works',
    'liveClassesPage.filter.title': 'Find your perfect tutor',
    'liveClassesPage.filter.language': 'Language',
    'liveClassesPage.filter.specialization': 'Specialization',
    'liveClassesPage.filter.apply': 'Apply Filters',
    'liveClassesPage.filter.allLanguages': 'All Languages',
    'liveClassesPage.filter.anySpecialization': 'Any Specialization',
    'liveClassesPage.teachers.topRated': 'Top Rated Teachers',
    'liveClassesPage.schedule.available': 'Available Classes',
    'liveClassesPage.schedule.spotsLeft': 'spots left',
    'liveClassesPage.schedule.with': 'with',
    'liveClassesPage.specialization.business': 'Business',
    'liveClassesPage.specialization.examPrep': 'Exam Prep',
    'liveClassesPage.specialization.conversation': 'Conversation',

    // About Page
    'aboutPage.title': 'About Lingova',
    'aboutPage.mission.title': 'Our Mission',
    'aboutPage.mission.description': 'To make quality language education accessible to everyone, everywhere. We believe that learning a language should be about communication, not just memorization.',
    'aboutPage.vision.title': 'Our Vision',
    'aboutPage.vision.description': 'A world where language barriers no longer limit human connection. Where anyone can learn to communicate confidently in any language they choose.',
    'aboutPage.values.title': 'Our Values',
    'aboutPage.values.quality': 'Quality Education',
    'aboutPage.values.quality.desc': 'We never compromise on the quality of our teaching materials and methods.',
    'aboutPage.values.human': 'Human Connection',
    'aboutPage.values.human.desc': 'Real teachers, real conversations, real communication.',
    'aboutPage.values.accessibility': 'Accessibility',
    'aboutPage.values.accessibility.desc': 'Language learning should be available to everyone, regardless of location or background.',

    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.progress': 'Your Progress',
    'dashboard.nextLesson': 'Next Lesson',
    'dashboard.upcomingClass': 'Upcoming Live Class',
    'dashboard.continue': 'Continue Learning',
    'dashboard.join': 'Join Class',
    'dashboard.courses': 'Your Courses',
    'dashboard.streak': 'Day Streak',
    'dashboard.completed': 'Lessons Completed',
    'dashboard.hours': 'Hours Learned',
    'dashboard.level': 'Level',
    'dashboard.xp': 'XP',
    'dashboard.streakLabel': 'Day Streak',
    'dashboard.dailyGoal': 'Daily Goal',
    'dashboard.leagueRank': 'League Rank',
    'dashboard.badges': 'Badges',
    'dashboard.inProgress': 'In Progress',
    'dashboard.continueLesson': 'Continue Lesson',
    'dashboard.dailyChallenge': 'Daily Challenge',
    'dashboard.achievements': 'Achievements',
    'dashboard.viewAll': 'View All',
    'dashboard.upcoming': 'Upcoming Live Class',
    'dashboard.joinWaiting': 'Join Waiting Room',
    'dashboard.welcomeBack': 'Welcome back,',
    'dashboard.motivation': "You're on a roll! Keep up the great work learning Business English.",

    // Auth
    'auth.backToHome': 'Back to Home',
    'auth.login.title': 'Welcome Back',
    'auth.login.subtitle': 'Sign in to continue your learning journey',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.rememberMe': 'Remember me',
    'auth.forgotPassword': 'Forgot password?',
    'auth.signIn': 'Sign In',
    'auth.or': 'or',
    'auth.continueGoogle': 'Continue with Google',
    'auth.noAccount': "Don't have an account?",
    'auth.signUp': 'Sign up',
    'auth.signup.title': 'Create Your Account',
    'auth.signup.subtitle': 'Start your language learning journey today',
    'auth.fullName': 'Full Name',
    'auth.confirmPassword': 'Confirm Password',
    'auth.agreeTerm': 'I agree to the',
    'auth.terms': 'Terms of Service',
    'auth.and': 'and',
    'auth.privacy': 'Privacy Policy',
    'auth.createAccount': 'Create Account',
    'auth.googleSignUp': 'Sign up with Google',
    'auth.hasAccount': 'Already have an account?',
    'auth.signInLink': 'Sign in',

    // Stats Section
    'stats.confidence': 'Learners gain oral confidence in 8 weeks',
    'stats.tutors': 'Certified tutors in English and French',
    'stats.countries': 'Countries represented in the Lingova community',

    // Testimonials
    'testimonials.label': 'Student Stories',
    'testimonials.title': 'A premium experience chosen by ambitious learners',
    'testimonials.subtitle': 'From Casablanca to Paris, learners choose Lingova for tailored coaching and measurable progress.',
    'testimonials.role.professional': 'Professional',
    'testimonials.role.student': 'Student',
    'testimonials.role.hsStudent': 'High School Student',

    // Courses Section
    'courses.viewAll': 'View All Courses',
    'courses.successRate': 'Student Success Rate',
    'courses.graduates': 'graduates',
    'courses.exploreCurriculum': 'Explore Curriculum',

    // Live Classes Section

    'liveClasses.ui.recording': 'LIVE RECORDING',
    'liveClasses.ui.teacher': 'Teacher',
    'liveClasses.badge.topRated': 'Top Rated',
    'liveClasses.badge.mentors': 'Mentors',

    // Methodology Page
    'methodology.prebadge': 'OUR APPROACH',
    'methodology.hero.title': 'Scientific learning. Real results.',
    'methodology.hero.subtitle': 'We combine adaptive AI with the empathy of certified teachers to deliver a fast, measurable, and human learning experience.',
    'methodology.hero.micro': 'CEFR-aligned • Data-driven progress • Small-group practice',

    'methodology.step1.title': 'Assess Your Level',
    'methodology.step1.desc': 'Start with a short, adaptive placement test to identify your strengths and learning gaps. Results power your personalized learning path.',
    'methodology.step2.title': 'Structured Curriculum',
    'methodology.step2.desc': 'Follow a CEFR-aligned curriculum built by linguists: clear milestones, targeted skills, and measurable outcomes.',
    'methodology.step3.title': 'Live Practice',
    'methodology.step3.desc': 'Join small-group or 1:1 sessions with certified native teachers for conversation, feedback, and cultural coaching.',
    'methodology.step4.title': 'Real-World Application',
    'methodology.step4.desc': 'Apply new skills in guided role-plays, simulations, and real tasks so you use language confidently in life and work.',

    'methodology.hybrid.title': 'AI where it helps. Humans where it matters.',
    'methodology.hybrid.desc': 'Smart practice engines give instant correction, personalized drills, and spaced repetition. Teachers focus on nuance, motivation, and authentic conversation — the combination speeds progress and builds confidence.',

    'methodology.evidence.title': 'Proven outcomes',
    'methodology.evidence.point1': '70% faster vocabulary retention with spaced repetition',
    'methodology.evidence.point2': '4.9★ average satisfaction from learners worldwide',
    'methodology.evidence.point3': 'CEFR improvement reports after each course stage',

    'methodology.faq.q1': 'Are classes live?',
    'methodology.faq.a1': 'Yes — teacher-led sessions are scheduled daily in multiple time zones.',
    'methodology.faq.q2': 'How long is the placement test?',
    'methodology.faq.a2': '~5 minutes. Instant results.',
    'methodology.faq.q3': 'Can I keep the same teacher?',
    'methodology.faq.a3': 'Yes — continuity options help steady progress.',
    'methodology.faq.q4': 'Do I get a certificate?',
    'methodology.faq.a4': 'Yes — earn CEFR-aligned certificates as you advance.',

    'methodology.cta.primary': 'Test My Level — Free',
    'methodology.cta.secondary': 'View Courses & Pricing',
    'methodology.cta.micro': 'Takes 5 minutes • Immediate personalized plan • No credit card required',

    // Help Center Page
    'helpCenter.title': 'Lingova Help Center',
    'helpCenter.subtitle': 'Find answers, solve problems, and get support for your Lingova experience.',
    'helpCenter.searchPlaceholder': 'Search for help (classes, payments, account…)',

    // Help Center Categories
    'helpCenter.categories.gettingStarted.title': 'Getting Started',
    'helpCenter.categories.gettingStarted.desc': 'Learn how to create an account and start learning.',
    'helpCenter.categories.booking.title': 'Booking Classes',
    'helpCenter.categories.booking.desc': 'Learn how to book, reschedule, or cancel classes.',
    'helpCenter.categories.payments.title': 'Payments & Billing',
    'helpCenter.categories.payments.desc': 'Information about subscriptions and payments.',
    'helpCenter.categories.technical.title': 'Technical Support',
    'helpCenter.categories.technical.desc': 'Fix login or technical issues.',
    'helpCenter.categories.teachers.title': 'Teachers & Classes',
    'helpCenter.categories.teachers.desc': 'Learn how Lingova live classes work.',
    'helpCenter.categories.account.title': 'Account Settings',
    'helpCenter.categories.account.desc': 'Manage your profile and preferences.',

    // Help Center FAQ
    'helpCenter.faq.title': 'Frequently Asked Questions',
    'helpCenter.faq.q1': 'How do I book a class?',
    'helpCenter.faq.a1': 'Go to the Live Classes page, choose a session, and click "Book Class".',
    'helpCenter.faq.q2': 'Can I cancel a class?',
    'helpCenter.faq.a2': 'Yes, classes can be canceled before the scheduled time from your dashboard.',
    'helpCenter.faq.q3': 'How do live classes work?',
    'helpCenter.faq.a3': 'Lingova live classes are small-group sessions led by certified teachers in real time.',
    'helpCenter.faq.q4': 'How do I change my password?',
    'helpCenter.faq.a4': 'Go to Account Settings and choose Change Password.',
    'helpCenter.faq.q5': 'Do I need special software?',
    'helpCenter.faq.a5': 'No, classes run directly in your browser.',
    'helpCenter.faq.q6': 'What languages does Lingova teach?',
    'helpCenter.faq.a6': 'Lingova currently offers English, French, and Arabic courses.',

    // Help Center Contact Support
    'helpCenter.contact.title': 'Still Need Help?',
    'helpCenter.contact.subtitle': 'Our team is here to support you.',
    'helpCenter.contact.button': 'Contact Support',

    // Help Center Quick Links
    'helpCenter.quickLinks.title': 'Popular Help Topics',
    'helpCenter.quickLinks.link1': 'Booking a class',
    'helpCenter.quickLinks.link2': 'Payment methods',
    'helpCenter.quickLinks.link3': 'Technical problems',
    'helpCenter.quickLinks.link4': 'Reset password',
    'helpCenter.quickLinks.link5': 'Joining live classes',

    // Live Classes Redesign
    'liveClassesNew.hero.badge': 'LIVE INTERACTIVE ENGLISH SESSIONS',
    'liveClassesNew.hero.titlePart1': 'Speak with confidence.',
    'liveClassesNew.hero.titlePart2': 'Reach your goals.',
    'liveClassesNew.hero.subtitle': 'Join powerful live classes where you practice, interact, and build real confidence with certified teachers guiding you every step.',
    'liveClassesNew.hero.cta.primary': 'Join a Live Class',
    'liveClassesNew.hero.cta.secondary': 'View Schedule',

    'liveClassesNew.howItWorks.title': 'How It Works',
    'liveClassesNew.howItWorks.step1.title': 'Choose Your Level',
    'liveClassesNew.howItWorks.step1.desc': 'Select the class that matches your current English proficiency.',
    'liveClassesNew.howItWorks.step2.title': 'Join the Live Session',
    'liveClassesNew.howItWorks.step2.desc': 'Connect with your teacher and classmates in our virtual classroom.',
    'liveClassesNew.howItWorks.step3.title': 'Practice & Get Feedback',
    'liveClassesNew.howItWorks.step3.desc': 'Speak actively and receive real-time corrections from experts.',

    'liveClassesNew.teachers.title': 'Meet Our Teachers',
    'liveClassesNew.teachers.viewProfile': 'View Profile',

    'liveClassesNew.schedule.title': 'Class Schedule',
    'liveClassesNew.schedule.level': 'Level',
    'liveClassesNew.schedule.date': 'Date',
    'liveClassesNew.schedule.time': 'Time',
    'liveClassesNew.schedule.teacher': 'Teacher',
    'liveClassesNew.schedule.bookNow': 'Book Now',

    'liveClassesNew.testimonials.title': 'Student Success Stories',

    'liveClassesNew.pricing.title': 'Simple, Transparent Pricing',
    'liveClassesNew.pricing.mostPopular': 'Most Popular',
    'liveClassesNew.pricing.basic.title': 'Basic',
    'liveClassesNew.pricing.basic.price': '490 MAD / $49',
    'liveClassesNew.pricing.basic.period': '/month',
    'liveClassesNew.pricing.basic.features': '4 Live Classes per month,Access to community,Standard support',
    'liveClassesNew.pricing.basic.cta': 'Get Basic',
    'liveClassesNew.pricing.pro.title': 'Pro',
    'liveClassesNew.pricing.pro.price': '890 MAD / $89',
    'liveClassesNew.pricing.pro.period': '/month',
    'liveClassesNew.pricing.pro.features': '8 Live Classes per month,Priority scheduling,1-on-1 Feedback session,Premium support',
    'liveClassesNew.pricing.pro.cta': 'Get Pro',
    'liveClassesNew.pricing.premium.title': 'Premium',
    'liveClassesNew.pricing.premium.price': '1490 MAD / $149',
    'liveClassesNew.pricing.premium.period': '/month',
    'liveClassesNew.pricing.premium.features': 'Unlimited Live Classes,Dedicated mentor,Advanced progress tracking,24/7 VIP support',
    'liveClassesNew.pricing.premium.cta': 'Get Premium',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.profile': 'Profil',
    'nav.courses': 'Cours',
    'nav.liveClasses': 'Cours en Direct',
    'nav.howItWorks': 'Comment ça marche',
    'nav.pricing': 'Tarifs',
    'nav.about': 'À propos',
    'nav.blog': 'Blog',
    'nav.login': 'Connexion',
    'nav.startLearning': 'Commencer',
    'nav.dashboard': 'Tableau de bord',
    'nav.aria.changeLanguage': 'Changer de langue',
    'nav.aria.toggleMenu': 'Ouvrir le menu',
    'promo.topBanner': 'Offre Limitée : Achetez 6 mois, obtenez 1 mois gratuit 🎉',

    // Hero Section
    'hero.title.1': 'Apprenez les Langues',
    'hero.title.2.accent': 'pour',
    'hero.title.2.text': 'une Vraie',
    'hero.title.3': 'Communication',
    'hero.subtitle': 'Des cours structurés, des professeurs en direct et une pratique guidée — tout en une seule école de langues en ligne.',
    'hero.cta.primary': 'Commencer',
    'hero.cta.secondary': 'Test de Niveau',
    'hero.trustedBadge': '#1 École de Langues de Confiance',
    'hero.activeLearners': 'Apprenants actifs',
    'hero.studentRating': 'Note des étudiants',
    'hero.badge.reserved': 'Places Réservées',
    'hero.roles.0': 'Professionnels',
    'hero.roles.1': 'Voyageurs',
    'hero.roles.2': 'Étudiants',

    // Trust Section
    'trust.title': 'Excellence Académique',
    'trust.subtitle': 'Programme conçu par des experts des meilleures universités mondiales',
    'trust.educators': 'Conçu par des éducateurs de langues expérimentés',
    'trust.learners': 'Approuvé par des apprenants au Maroc et ailleurs',

    // About Section
    'about.title': 'Nous Sommes Lingova',
    'about.description': 'Lingova est une école de langues en ligne conçue pour la communication réelle. Nous combinons un apprentissage structuré avec une interaction humaine en direct pour vous aider à vraiment parler et utiliser votre nouvelle langue.',
    'about.highlight': 'Communication Réelle',

    // Community Section
    'community.title': 'Rejoignez Notre Communauté Mondiale',
    'community.cta': 'Suivez-nous',

    // Custom Package Section
    'pricing.custom.title': 'Concevez Votre Forfait Personnalisé',
    'pricing.custom.subtitle': 'Lingova propose une variété de forfaits à des prix compétitifs, adaptés à vos objectifs et à votre disponibilité.',
    'pricing.custom.offer': 'Offre Limitée : Achetez 6 mois, obtenez 1 mois gratuit 🎉',
    'pricing.custom.duration': 'Durée du forfait',
    'pricing.custom.sessions': 'Séances par semaine',
    'pricing.custom.month': 'Mois',
    'pricing.custom.sessionsUnit': 'Séances',
    'pricing.custom.mostPopular': 'Le plus demandé',
    'pricing.custom.totalPrice': 'Prix Total',
    'pricing.custom.startNow': 'Commencer',
    'pricing.custom.programFor': 'Programme pour',
    'pricing.custom.perWeek': 'Séances par semaine',
    'pricing.custom.sessionLength': 'Séances de 1h30min',

    // How It Works
    'howItWorks.title': 'Comment ça Marche',
    'howItWorks.learn.title': 'Apprenez avec Structure',
    'howItWorks.learn.description': 'Suivez notre programme éprouvé conçu par des experts en langues. Progressez à travers des niveaux clairs.',
    'howItWorks.practice.title': 'Pratiquez avec des Professeurs',
    'howItWorks.practice.description': 'Rejoignez des cours en direct avec des professeurs qualifiés. Obtenez un retour en temps réel.',
    'howItWorks.communicate.title': 'Communiquez avec Confiance',
    'howItWorks.communicate.description': 'Appliquez ce que vous apprenez dans des conversations réelles. Développez des compétences durables.',

    // Common
    'courses.title': 'Explorez Nos Cours',
    'courses.subtitle': 'Choisissez parmi des programmes linguistiques structurés',
    'courses.explore': 'Explorer le Cours',
    'courses.english.title': 'Anglais',
    'courses.english.description': 'Maîtrisez la communication mondiale avec des cours d\'anglais complets.',
    'courses.french.title': 'Français',
    'courses.french.description': 'Apprenez la langue de la diplomatie et de la culture.',
    'courses.arabic.title': 'Arabe',
    'courses.arabic.description': 'Découvrez l\'arabe standard moderne et les dialectes régionaux.',

    'liveClasses.title': 'Cours en Direct avec de Vrais Professeurs',
    'liveClasses.subtitle': 'Découvrez le pouvoir de l\'interaction humaine. Nos professeurs qualifiés vous guident à travers de vraies conversations.',

    'liveClasses.whyChoose': 'Pourquoi Choisir Lingova',
    'liveClasses.features.title': 'Tout ce dont vous avez besoin pour maîtriser une langue',
    'liveClasses.features.subtitle': 'Tout ce dont vous avez besoin pour maîtriser une nouvelle langue efficacement et agréablement.',

    // Live Classes Features (New)
    'liveClasses.features.interactive.title': 'Interaction en direct',
    'liveClasses.features.interactive.desc': 'Mise en pratique directe et conseils immédiats pour améliorer vos performances.',
    'liveClasses.features.teachers.title': "Professeurs d'anglais certifiés",
    'liveClasses.features.teachers.desc': 'Experts linguistiques avec des méthodes d\'enseignement éprouvées et efficaces.',
    'liveClasses.features.flexible.title': 'Horaires ultra-flexibles',
    'liveClasses.features.flexible.desc': "Des cours le matin, le soir et le week-end pour s'adapter à votre emploi du temps.",

    'whyLingova.title': 'Pourquoi Lingova',
    'whyLingova.badge': 'Pourquoi Lingova ?',
    'whyLingova.titleExtended': 'Pourquoi Choisir Lingova Pour Apprendre Les Langues ?',
    'whyLingova.communication': 'Focus sur la communication réelle',
    'whyLingova.teachers': 'Des enseignants du monde entier',
    'whyLingova.support': 'Équipe de support multilingue disponible 24h/24 et 7j/7',
    'whyLingova.packages': 'Forfaits éducatifs personnalisés adaptés à vos besoins',
    'whyLingova.interactive': 'Sessions interactives avec des enseignants spécialisés',
    'whyLingova.flexible': 'Apprenez n\'importe quand et n\'importe où',
    'whyLingova.cta': 'Commencez Maintenant',

    'pricing.title': 'Tarifs Simples et Transparents',
    'pricing.subtitle': 'Choisissez le plan qui correspond à vos objectifs',
    'pricing.free.title': 'Essai Gratuit',
    'pricing.free.price': '0 MAD / $0',
    'pricing.free.period': '7 jours',
    'pricing.free.features': 'Accès aux leçons de démarrage,Matériel de cours limité,Accès au forum',
    'pricing.free.cta': 'Essai Gratuit',
    'pricing.premium.title': 'Premium',
    'pricing.premium.price': '290 MAD / $29',
    'pricing.premium.period': '/mois',
    'pricing.premium.features': 'Accès complet aux cours,Suivi des progrès,Ressources téléchargeables,Certificat',
    'pricing.premium.cta': 'Obtenir Premium',
    'pricing.live.title': 'Accès Live',
    'pricing.live.price': '790 MAD / $79',
    'pricing.live.period': '/mois',
    'pricing.live.features': 'Tout dans Premium,Cours en direct illimités,Sessions 1-on-1,Support prioritaire',
    'pricing.live.cta': 'Obtenir Accès Live',
    'pricing.popular': 'Le Plus Populaire',

    'cta.title': 'Commencez à Communiquer avec Confiance',
    'cta.subtitle': 'Rejoignez des milliers d\'apprenants qui parlent déjà leur nouvelle langue.',
    'cta.button': 'Commencer Aujourd\'hui',

    'footer.slogan': 'Apprenez les Langues pour Communiquer Vraiment',
    'footer.company': 'Entreprise',
    'footer.resources': 'Ressources',
    'footer.support': 'Support',
    'footer.rights': '© 2024 Lingova. Tous droits réservés.',
    'footer.privacy': 'Politique de Confidentialité',
    'footer.refundPolicy': 'Politique de Remboursement',
    'footer.terms': 'Conditions d\'Utilisation',
    'footer.mission': 'Chez Lingova, nous donnons aux apprenants du monde entier les moyens de communiquer avec confiance, d\'embrasser diverses cultures et d\'acquérir les compétences nécessaires pour réussir dans un monde connecté.',

    // Footer Links
    'footer.links.careers': 'Carrières',
    'footer.links.press': 'Presse',
    'footer.links.contact': 'Contact',
    'footer.links.partners': 'Partenaires',
    'footer.links.blog': 'Blog',
    'footer.links.placementTest': 'Test de niveau',
    'footer.links.methodology': 'Méthodologie',
    'footer.links.help': 'Centre d\'aide',
    'footer.links.faq': 'FAQ',
    'footer.links.community': 'Communauté',
    'footer.links.feedback': 'Retour',
    'footer.links.security': 'Sécurité',

    // Courses Preview
    'courses.popular.title': 'Cours de Langues Populaires',
    'courses.popular.subtitle': 'Explorez nos cours structurés les plus populaires pour passer de débutant absolu à courant.',
    'courses.curriculum': 'Notre Programme',
    'courses.viewSyllabus': 'Voir le Programme',
    'courses.preview.english.title': 'Anglais pour Débutants (A1)',
    'courses.preview.english.desc': 'Commencez votre voyage en anglais avec la grammaire et le vocabulaire de base.',
    'courses.preview.french.title': 'Français Intermédiaire (B2)',
    'courses.preview.french.desc': 'Maîtrisez les structures de phrases complexes et engagez des conversations fluides.',
    'courses.preview.arabic.title': 'Arabe Avancé (C1)',
    'courses.preview.arabic.desc': 'Plongez dans la littérature arabe, la culture et la communication avancée.',
    'courses.metrics.lessons': 'Leçons',
    'courses.metrics.hours': 'Heures',
    'courses.metrics.students': 'Étudiants',
    'courses.metrics.certified': 'Certifié',

    // Live Classes Section (Home)
    'liveClasses.section.title': 'Cours en Direct avec de Vrais Professeurs',
    'liveClasses.section.subtitle': 'Vivez une expérience d\'apprentissage immersive avec des locuteurs natifs. Pratiquez la conversation, obtenez des retours instantanés.',
    'liveClasses.banner.join': 'Rejoindre 150+',
    'liveClasses.banner.liveNow': 'En direct maintenant',
    'liveClasses.feature.smallGroups': 'Sessions en Petits Groupes',
    'liveClasses.feature.smallGroups.desc': 'Max 6 étudiants pour une attention personnalisée.',
    'liveClasses.feature.interactive': 'Leçons Interactives de 60 Min',
    'liveClasses.feature.interactive.desc': 'Pratique structurée de l\'oral avec corrections en temps réel.',
    'liveClasses.feature.flexible': 'Horaires Flexibles',
    'liveClasses.feature.flexible.desc': 'Réservez des cours 24/7 selon votre emploi du temps.',
    'liveClasses.cta': 'Commencer à apprendre',

    // Custom Package Section
    'customPackage.tag': 'Parcours Personnalisé',
    'customPackage.title': 'Créez votre forfait',
    'customPackage.title.highlight': 'Linguistique Parfait',
    'customPackage.subtitle': "Sélectionnez vos objectifs et votre emploi du temps. Nous concevrons un programme adapté à votre vie.",
    'customPackage.vip.trigger.title': 'Cours Particuliers',
    'customPackage.vip.trigger.subtitle': 'Professeur Privé',
    'customPackage.duration': 'Durée',
    'customPackage.sessions': 'Sessions',
    'customPackage.month': 'Mois',
    'customPackage.sessionsUnit': 'Sessions/semaine',
    'customPackage.mostPopular': 'Plus Populaire',
    'customPackage.totalPrice': 'Prix Total',
    'customPackage.programFor': 'Programme de',
    'customPackage.perWeek': 'Sessions par semaine',
    'customPackage.sessionLength': '60 min / session',
    'customPackage.startNow': 'Commencer Maintenant',
    'customPackage.vip.modal.title': 'Forfait VIP',
    'customPackage.vip.modal.trial': 'Essayez la première séance',
    'customPackage.vip.modal.free': 'Gratuitement',
    'customPackage.vip.feature.flexibility': 'Horaires Flexibles',
    'customPackage.vip.feature.personalized': 'Approche Personnalisée',
    'customPackage.vip.feature.tracking': 'Suivi Dédié',
    'customPackage.vip.cta': 'Commencer Maintenant',

    // Stats Section (Home)
    'stats.expertTutors': 'Professeurs Experts',
    'stats.students': 'Étudiants',
    'stats.liveDaily': 'Cours en Direct Quotidiens',

    // Blog Section
    'blog.badge': 'Notre Blog',
    'blog.title': 'Dernières nouvelles de Lingova',
    'blog.subtitle': "Conseils pratiques de grammaire, guides culturels et astuces d'étude intelligentes pour accélérer votre parcours linguistique.",
    'blog.viewAll': 'Voir tous les articles',
    'blog.featured': 'En Vedette',
    'blog.search': 'Rechercher des articles...',
    'blog.readMore': 'Lire la suite',
    'blog.newsletter.title': "Rejoignez notre communauté d'apprentissage",
    'blog.newsletter.desc': 'Recevez les derniers conseils linguistiques, des ressources gratuites et des offres exclusives directement dans votre boîte de réception.',
    'blog.newsletter.placeholder': 'Entrez votre adresse email',
    'blog.newsletter.button': "S'abonner",
    'blog.newsletter.disclaimer': 'Pas de spam, désabonnez-vous à tout moment.',

    // Courses Page
    'coursesPage.title': 'Nos Cours',
    'coursesPage.subtitle': 'Découvrez des programmes linguistiques structurés',
    'coursesPage.filter.language': 'Langue',
    'coursesPage.filter.level': 'Niveau',
    'coursesPage.filter.all': 'Tous',
    'coursesPage.level.beginner': 'Débutant',
    'coursesPage.level.intermediate': 'Intermédiaire',
    'coursesPage.level.advanced': 'Avancé',
    'coursesPage.lessons': 'leçons',
    'coursesPage.hours': 'heures',

    'liveClassesPage.title': 'Cours en Direct',
    'liveClassesPage.subtitle': 'Apprenez avec des professeurs qualifiés en sessions interactives',
    'liveClassesPage.teachers.title': 'Rencontrez Nos Professeurs',
    'liveClassesPage.schedule.title': 'Prochains Cours',
    'liveClassesPage.book': 'Réserver',
    'liveClassesPage.viewProfile': 'Voir le Profil',
    'liveClassesPage.header.tag': 'Apprentissage en Direct',
    'liveClassesPage.header.title.start': 'Maîtrisez les langues avec',
    'liveClassesPage.header.title.highlight': 'des experts natifs',
    'liveClassesPage.header.subtitle': 'Rejoignez des cours en petits groupes, pratiquez la conversation réelle et obtenez des retours personnalisés de professeurs certifiés.',
    'liveClassesPage.header.findClass': 'Trouver un Cours',
    'liveClassesPage.header.howItWorks': 'Comment ça marche',
    'liveClassesPage.filter.title': 'Trouvez votre tuteur idéal',
    'liveClassesPage.filter.language': 'Langue',
    'liveClassesPage.filter.specialization': 'Spécialisation',
    'liveClassesPage.filter.apply': 'Appliquer les filtres',
    'liveClassesPage.filter.allLanguages': 'Toutes les langues',
    'liveClassesPage.filter.anySpecialization': 'Toute spécialisation',
    'liveClassesPage.teachers.topRated': 'Professeurs les mieux notés',
    'liveClassesPage.schedule.available': 'Cours disponibles',
    'liveClassesPage.schedule.spotsLeft': 'places restantes',
    'liveClassesPage.schedule.with': 'avec',
    'liveClassesPage.specialization.business': 'Affaires',
    'liveClassesPage.specialization.examPrep': 'Préparation aux Examens',
    'liveClassesPage.specialization.conversation': 'Conversation',

    'aboutPage.title': 'À Propos de Lingova',
    'aboutPage.mission.title': 'Notre Mission',
    'aboutPage.mission.description': 'Rendre l\'éducation linguistique de qualité accessible à tous, partout.',
    'aboutPage.vision.title': 'Notre Vision',
    'aboutPage.vision.description': 'Un monde où les barrières linguistiques ne limitent plus la connexion humaine.',
    'aboutPage.values.title': 'Nos Valeurs',
    'aboutPage.values.quality': 'Éducation de Qualité',
    'aboutPage.values.quality.desc': 'Nous ne compromettons jamais la qualité.',
    'aboutPage.values.human': 'Connexion Humaine',
    'aboutPage.values.human.desc': 'Vrais professeurs, vraies conversations.',
    'aboutPage.values.accessibility': 'Accessibilité',
    'aboutPage.values.accessibility.desc': 'L\'apprentissage des langues pour tous.',

    'dashboard.welcome': 'Bienvenue',
    'dashboard.progress': 'Votre Progression',
    'dashboard.nextLesson': 'Prochaine Leçon',
    'dashboard.upcomingClass': 'Prochain Cours en Direct',
    'dashboard.continue': 'Continuer',
    'dashboard.join': 'Rejoindre',
    'dashboard.courses': 'Vos Cours',
    'dashboard.streak': 'Jours Consécutifs',
    'dashboard.completed': 'Leçons Terminées',
    'dashboard.hours': 'Heures d\'Apprentissage',
    'dashboard.level': 'Niveau',
    'dashboard.xp': 'XP',
    'dashboard.streakLabel': 'Série',
    'dashboard.dailyGoal': 'Objectif Quotidien',
    'dashboard.leagueRank': 'Rang Ligue',
    'dashboard.badges': 'Badges',
    'dashboard.inProgress': 'En cours',
    'dashboard.continueLesson': 'Continuer la leçon',
    'dashboard.dailyChallenge': 'Défi du jour',
    'dashboard.achievements': 'Succès',
    'dashboard.viewAll': 'Voir tout',
    'dashboard.upcoming': 'Prochain cours',
    'dashboard.joinWaiting': 'Rejoindre la salle',
    'dashboard.welcomeBack': 'Bon retour,',
    'dashboard.motivation': "Vous êtes sur une bonne lancée ! Continuez votre excellent travail.",

    // Auth
    'auth.backToHome': 'Retour à l\'accueil',
    'auth.login.title': 'Bon retour',
    'auth.login.subtitle': 'Connectez-vous pour continuer votre apprentissage',
    'auth.email': 'Email',
    'auth.password': 'Mot de passe',
    'auth.rememberMe': 'Se souvenir de moi',
    'auth.forgotPassword': 'Mot de passe oublié ?',
    'auth.signIn': 'Se connecter',
    'auth.or': 'ou',
    'auth.continueGoogle': 'Continuer avec Google',
    'auth.noAccount': "Pas encore de compte ?",
    'auth.signUp': 'S\'inscrire',
    'auth.signup.title': 'Créer votre compte',
    'auth.signup.subtitle': 'Commencez votre voyage linguistique aujourd\'hui',
    'auth.fullName': 'Nom complet',
    'auth.confirmPassword': 'Confirmer le mot de passe',
    'auth.agreeTerm': 'J\'accepte les',
    'auth.terms': 'Conditions d\'utilisation',
    'auth.and': 'et',
    'auth.privacy': 'Politique de confidentialité',
    'auth.createAccount': 'Créer un compte',
    'auth.googleSignUp': 'S\'inscrire avec Google',
    'auth.hasAccount': 'Déjà un compte ?',
    'auth.signInLink': 'Se connecter',

    // Stats Section
    'stats.confidence': 'Les apprenants gagnent en confiance orale en 8 semaines',
    'stats.tutors': 'Tuteurs certifiés en anglais et français',
    'stats.countries': 'Pays représentés dans la communauté Lingova',

    // Testimonials
    'testimonials.label': 'Témoignages',
    'testimonials.title': 'Une expérience premium choisie par des apprenants ambitieux',
    'testimonials.subtitle': 'De Casablanca à Paris, les apprenants choisissent Lingova pour un coaching sur mesure et des progrès mesurables.',
    'testimonials.role.professional': 'Professionnel',
    'testimonials.role.student': 'Étudiant',
    'testimonials.role.hsStudent': 'Lycéen',

    // Courses Section
    'courses.viewAll': 'Voir tous les cours',
    'courses.successRate': 'Taux de réussite',
    'courses.graduates': 'diplômés',
    'courses.exploreCurriculum': 'Explorer le programme',

    // Live Classes Section

    'liveClasses.ui.recording': 'ENREGISTREMENT',
    'liveClasses.ui.teacher': 'Professeur',
    'liveClasses.badge.topRated': 'Mieux Notés',
    'liveClasses.badge.mentors': 'Mentors',

    // Methodology Page
    'methodology.hero.title': 'Apprentissage scientifique. Résultats concrets.',
    'methodology.hero.subtitle': "Nous combinons l’IA adaptative et l’empathie de professeurs certifiés pour offrir un apprentissage rapide, mesurable et humain.",
    'methodology.cta.primary': 'Évaluer mon niveau — Gratuit',

    'methodology.step1.title': 'Évaluez votre niveau',
    'methodology.step2.title': 'Programme structuré',
    'methodology.step3.title': 'Pratique en direct',
    'methodology.step4.title': 'Application réelle',

    // Help Center Page
    'helpCenter.title': 'Centre d\'Aide Lingova',
    'helpCenter.subtitle': 'Trouvez des réponses, résolvez des problèmes et obtenez de l\'aide pour votre expérience Lingova.',
    'helpCenter.searchPlaceholder': 'Rechercher de l\'aide (cours, paiements, compte…)',

    // Help Center Categories
    'helpCenter.categories.gettingStarted.title': 'Pour Commencer',
    'helpCenter.categories.gettingStarted.desc': 'Apprenez à créer un compte et à commencer à apprendre.',
    'helpCenter.categories.booking.title': 'Réservation de Cours',
    'helpCenter.categories.booking.desc': 'Apprenez à réserver, reprogrammer ou annuler des cours.',
    'helpCenter.categories.payments.title': 'Paiements & Facturation',
    'helpCenter.categories.payments.desc': 'Informations sur les abonnements et les paiements.',
    'helpCenter.categories.technical.title': 'Support Technique',
    'helpCenter.categories.technical.desc': 'Résoudre les problèmes de connexion ou techniques.',
    'helpCenter.categories.teachers.title': 'Professeurs & Cours',
    'helpCenter.categories.teachers.desc': 'Découvrez comment fonctionnent les cours en direct de Lingova.',
    'helpCenter.categories.account.title': 'Paramètres du Compte',
    'helpCenter.categories.account.desc': 'Gérez votre profil et vos préférences.',

    // Help Center FAQ
    'helpCenter.faq.title': 'Questions Fréquemment Posées',
    'helpCenter.faq.q1': 'Comment réserver un cours ?',
    'helpCenter.faq.a1': 'Allez sur la page Cours en Direct, choisissez une session et cliquez sur "Réserver".',
    'helpCenter.faq.q2': 'Puis-je annuler un cours ?',
    'helpCenter.faq.a2': 'Oui, les cours peuvent être annulés avant l\'heure prévue depuis votre tableau de bord.',
    'helpCenter.faq.q3': 'Comment fonctionnent les cours en direct ?',
    'helpCenter.faq.a3': 'Les cours en direct de Lingova sont des sessions en petits groupes dirigées par des professeurs certifiés en temps réel.',
    'helpCenter.faq.q4': 'Comment modifier mon mot de passe ?',
    'helpCenter.faq.a4': 'Allez dans les Paramètres du Compte et choisissez Modifier le Mot de Passe.',
    'helpCenter.faq.q5': 'Ai-je besoin d\'un logiciel spécial ?',
    'helpCenter.faq.a5': 'Non, les cours se déroulent directement dans votre navigateur.',
    'helpCenter.faq.q6': 'Quelles langues Lingova enseigne-t-il ?',
    'helpCenter.faq.a6': 'Lingova propose actuellement des cours d\'anglais, de français et d\'arabe.',

    // Help Center Contact Support
    'helpCenter.contact.title': 'Toujours Besoin d\'Aide ?',
    'helpCenter.contact.subtitle': 'Notre équipe est là pour vous aider.',
    'helpCenter.contact.button': 'Contacter le Support',

    // Help Center Quick Links
    'helpCenter.quickLinks.title': 'Sujets d\'aide populaires',
    'helpCenter.quickLinks.link1': 'Réserver un cours',
    'helpCenter.quickLinks.link2': 'Méthodes de paiement',
    'helpCenter.quickLinks.link3': 'Problèmes techniques',
    'helpCenter.quickLinks.link4': 'Réinitialiser le mot de passe',
    'helpCenter.quickLinks.link5': 'Rejoindre des cours en direct',

    // Live Classes Redesign
    'liveClassesNew.hero.badge': 'SESSIONS D\'ANGLAIS INTERACTIVES EN DIRECT',
    'liveClassesNew.hero.titlePart1': 'Maîtrisez l\'anglais avec des',
    'liveClassesNew.hero.titlePart2': 'Cours Interactifs en Direct',
    'liveClassesNew.hero.subtitle': 'Rejoignez des sessions en temps réel avec des professeurs certifiés. Parlez, pratiquez, progressez — en direct.',
    'liveClassesNew.hero.cta.primary': 'Rejoindre un cours',
    'liveClassesNew.hero.cta.secondary': 'Voir le planning',

    'liveClassesNew.howItWorks.title': 'Comment ça marche',
    'liveClassesNew.howItWorks.step1.title': 'Choisissez votre niveau',
    'liveClassesNew.howItWorks.step1.desc': 'Sélectionnez le cours qui correspond à votre niveau d\'anglais actuel.',
    'liveClassesNew.howItWorks.step2.title': 'Rejoignez la session en direct',
    'liveClassesNew.howItWorks.step2.desc': 'Connectez-vous avec votre professeur et vos camarades dans notre classe virtuelle.',
    'liveClassesNew.howItWorks.step3.title': 'Pratiquez et obtenez des retours',
    'liveClassesNew.howItWorks.step3.desc': 'Parlez activement et recevez des corrections en temps réel par des experts.',

    'liveClassesNew.teachers.title': 'Rencontrez Nos Professeurs',
    'liveClassesNew.teachers.viewProfile': 'Voir le profil',

    'liveClassesNew.schedule.title': 'Planning des Cours',
    'liveClassesNew.schedule.level': 'Niveau',
    'liveClassesNew.schedule.date': 'Date',
    'liveClassesNew.schedule.time': 'Heure',
    'liveClassesNew.schedule.teacher': 'Professeur',
    'liveClassesNew.schedule.bookNow': 'Réserver',

    'liveClassesNew.testimonials.title': 'Histoires de Réussite d\'Étudiants',

    'liveClassesNew.pricing.title': 'Tarifs Simples et Transparents',
    'liveClassesNew.pricing.mostPopular': 'Le Plus Populaire',
    'liveClassesNew.pricing.basic.title': 'Basique',
    'liveClassesNew.pricing.basic.price': '49€',
    'liveClassesNew.pricing.basic.period': '/mois',
    'liveClassesNew.pricing.basic.features': '4 cours en direct par mois,Accès à la communauté,Support standard',
    'liveClassesNew.pricing.basic.cta': 'Obtenir Basique',
    'liveClassesNew.pricing.pro.title': 'Pro',
    'liveClassesNew.pricing.pro.price': '89€',
    'liveClassesNew.pricing.pro.period': '/mois',
    'liveClassesNew.pricing.pro.features': '8 cours en direct par mois,Planification prioritaire,Session de feedback 1-à-1,Support premium',
    'liveClassesNew.pricing.pro.cta': 'Obtenir Pro',
    'liveClassesNew.pricing.premium.title': 'Premium',
    'liveClassesNew.pricing.premium.price': '149€',
    'liveClassesNew.pricing.premium.period': '/mois',
    'liveClassesNew.pricing.premium.features': 'Cours en direct illimités,Mentor dédié,Suivi de progression avancé,Support VIP 24/7',
    'liveClassesNew.pricing.premium.cta': 'Obtenir Premium',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.profile': 'الملف الشخصي',
    'nav.courses': 'الدورات',
    'nav.liveClasses': 'الدروس المباشرة',
    'nav.howItWorks': 'كيف يعمل',
    'nav.pricing': 'الأسعار',
    'nav.about': 'من نحن',
    'nav.blog': 'المدونة',
    'nav.login': 'تسجيل الدخول',
    'nav.startLearning': 'ابدأ التعلم',
    'nav.dashboard': 'لوحة التحكم',
    'nav.aria.changeLanguage': 'تغيير اللغة',
    'nav.aria.toggleMenu': 'تبديل القائمة',
    'promo.topBanner': 'عرض لفترة محدودة: اشترِ 6 أشهر واحصل على شهر واحد مجانًا 🎉',

    // Hero Section
    'hero.title.1': 'تعلم اللغات',
    'hero.title.2.accent': 'ل',
    'hero.title.2.text': 'تواصل',
    'hero.title.3': 'حقيقي',
    'hero.subtitle': 'دورات منظمة، مدرسون مباشرون، وممارسة موجهة — كل ذلك في مدرسة لغات واحدة عبر الإنترنت.',
    'hero.cta.primary': 'ابدأ التعلم',
    'hero.cta.secondary': 'خض اختبار تحديد المستوى',
    'hero.trustedBadge': '#1 المدرسة اللغوية الأولى الموثوقة',
    'hero.activeLearners': 'متعلم نشط',
    'hero.studentRating': 'تقييم الطلاب',
    'hero.badge.reserved': 'المقاعد المحجوزة',
    'hero.roles.0': 'محترفي الأعمال',
    'hero.roles.1': 'المسافرين',
    'hero.roles.2': 'الطلاب',

    // Trust Section
    'trust.title': 'التميز الأكاديمي',
    'trust.subtitle': 'مناهج صممت من قبل خبراء من جامعات عالمية رائدة',
    'trust.educators': 'تم تصميمه من قبل معلمي لغات ذوي خبرة',
    'trust.learners': 'موثوق به من المتعلمين في المغرب وخارجه',

    // About Section
    'about.title': 'نحن لينغوفا',
    'about.description': 'لينغوفا هي مدرسة لغات عبر الإنترنت مصممة للتواصل الحقيقي. نجمع بين التعلم المنظم والتفاعل البشري المباشر لمساعدتك على التحدث واستخدام لغتك الجديدة فعلياً.',
    'about.highlight': 'تواصل حقيقي',

    // Community Section
    'community.title': 'انضم إلى مجتمعنا العالمي',
    'community.cta': 'تابعنا',

    // Custom Package Section
    'pricing.custom.title': 'صمم باقتك التعليمية المخصصة',
    'pricing.custom.subtitle': 'تقدم لينغوفا مجموعة متنوعة من الباقات بأسعار تنافسية، مصممة لتناسب أهدافك وتوافرك.',
    'pricing.custom.offer': 'عرض لفترة محدودة: اشترِ 6 أشهر واحصل على شهر واحد مجانًا 🎉',
    'pricing.custom.duration': 'مدة الباقة',
    'pricing.custom.sessions': 'جلسات في الأسبوع',
    'pricing.custom.month': 'شهر',
    'pricing.custom.sessionsUnit': 'جلسات',
    'pricing.custom.mostPopular': 'الأكثر طلبا',
    'pricing.custom.totalPrice': 'السعر الإجمالي',
    'pricing.custom.startNow': 'ابدأ الآن',
    'pricing.custom.programFor': 'برنامج لـ',
    'pricing.custom.perWeek': 'جلسات في الأسبوع',
    'pricing.custom.sessionLength': 'جلسات مدتها 1س 30د',

    // How It Works
    'howItWorks.title': 'كيف يعمل',
    'howItWorks.learn.title': 'تعلم بشكل منظم',
    'howItWorks.learn.description': 'اتبع منهجنا المُثبت المصمم من قبل خبراء اللغة. تقدم عبر مستويات واضحة مع دروس جذابة.',
    'howItWorks.practice.title': 'تدرب مع المعلمين',
    'howItWorks.practice.description': 'انضم إلى دروس مباشرة مع معلمين مؤهلين. احصل على تعليقات فورية وتدرب على التحدث.',
    'howItWorks.communicate.title': 'تواصل بثقة',
    'howItWorks.communicate.description': 'طبق ما تتعلمه في محادثات حقيقية. ابنِ مهارات دائمة تعمل في العالم الحقيقي.',

    // Blog Section
    'blog.badge': 'مدونتنا',
    'blog.title': 'الأحدث من لينغوفا',
    'blog.subtitle': 'نصائح نحوية عملية، أدلة ثقافية، وحيل دراسية ذكية لتسريع رحلة تعلم اللغة لديك.',
    'blog.viewAll': 'عرض جميع المقالات',
    'blog.featured': 'مميز',
    'blog.search': 'بحث في المقالات...',
    'blog.readMore': 'اقرأ المزيد',
    'blog.newsletter.title': 'انضم إلى مجتمعنا التعليمي',
    'blog.newsletter.desc': 'احصل على أحدث النصائح اللغوية، والموارد المجانية، والعروض الحصرية مباشرة إلى صندوق الوارد الخاص بك.',
    'blog.newsletter.placeholder': 'أدخل عنوان بريدك الإلكتروني',
    'blog.newsletter.button': 'اشتراك',
    'blog.newsletter.disclaimer': 'لا رسائل مزعجة، يمكنك إلغاء الاشتراك في أي وقت.',

    // Common
    'courses.title': 'استكشف دوراتنا',
    'courses.subtitle': 'اختر من برامج لغوية منظمة مصممة للتواصل الحقيقي',
    'courses.explore': 'استكشف الدورة',
    'courses.english.title': 'الإنجليزية',
    'courses.english.description': 'أتقن التواصل العالمي مع دورات إنجليزية شاملة من المبتدئ إلى المتقدم.',
    'courses.french.title': 'الفرنسية',
    'courses.french.description': 'تعلم لغة الدبلوماسية والثقافة مع برامج فرنسية منظمة.',
    'courses.arabic.title': 'العربية',
    'courses.arabic.description': 'اكتشف العربية الفصحى الحديثة واللهجات الإقليمية مع إرشاد الخبراء.',

    'liveClasses.title': 'دروس مباشرة مع معلمين حقيقيين',
    'liveClasses.subtitle': 'اختبر قوة التفاعل البشري. يرشدك معلمونا المؤهلون خلال محادثات حقيقية.',

    'liveClasses.whyChoose': 'لماذا تختار لينغوفا',
    'liveClasses.features.title': 'كل ما تحتاجه لإتقان لغة جديدة',
    'liveClasses.features.subtitle': 'كل ما تحتاجه لإتقان لغة جديدة بفعالية ومتعة.',

    // Live Classes Features (New)
    'liveClasses.features.interactive.title': 'تفاعل حيّ في كل درس',
    'liveClasses.features.interactive.desc': 'تطبيقات عملية مباشرة وتوجيه فوري لتحسين أدائك',
    'liveClasses.features.teachers.title': 'مدرسون معتمدون',
    'liveClasses.features.teachers.desc': 'خبراء لغويون بأساليب تدريس مجربة وفعّالة.',
    'liveClasses.features.flexible.title': 'جدولة فائقة المرونة',
    'liveClasses.features.flexible.desc': 'حصص صباحية ومسائية وفي عطلات نهاية الأسبوع لتناسب جدولك.',

    'whyLingova.title': 'لماذا لينغوفا',
    'whyLingova.badge': 'لماذا لينغوفا؟',
    'whyLingova.titleExtended': 'لماذا تختار لينغوفا لتعلم اللغات؟',
    'whyLingova.communication': 'التركيز على التواصل الحقيقي',
    'whyLingova.teachers': 'معلمون من جميع أنحاء العالم',
    'whyLingova.support': 'فريق دعم متعدد اللغات متاح 24/7',
    'whyLingova.packages': 'باقات تعليمية مخصصة تناسب احتياجاتك',
    'whyLingova.interactive': 'جلسات تفاعلية مع مدرسين متخصصين',
    'whyLingova.flexible': 'تعلم في أي وقت وفي أي مكان',
    'whyLingova.cta': 'ابدأ الآن',

    'pricing.title': 'أسعار بسيطة وشفافة',
    'pricing.subtitle': 'اختر الخطة التي تناسب أهدافك التعليمية',
    'pricing.free.title': 'تجربة مجانية',
    'pricing.free.price': '0 MAD / $0',
    'pricing.free.period': '7 أيام',
    'pricing.free.features': 'الوصول إلى الدروس الأولى,مواد الدورة المحدودة,الوصول إلى منتدى المجتمع',
    'pricing.free.cta': 'ابدأ مجاناً',
    'pricing.premium.title': 'بريميوم',
    'pricing.premium.price': '290 MAD / $29',
    'pricing.premium.period': '/شهر',
    'pricing.premium.features': 'الوصول الكامل للدورات,تتبع التقدم,موارد قابلة للتحميل,شهادة إتمام',
    'pricing.premium.cta': 'احصل على بريميوم',
    'pricing.live.title': 'الوصول المباشر',
    'pricing.live.price': '790 MAD / $79',
    'pricing.live.period': '/شهر',
    'pricing.live.features': 'كل شيء في بريميوم,دروس مباشرة غير محدودة,جلسات فردية مع المعلم,دعم ذو أولوية',
    'pricing.live.cta': 'احصل على الوصول المباشر',
    'pricing.popular': 'الأكثر شعبية',

    'cta.title': 'ابدأ التواصل بثقة',
    'cta.subtitle': 'انضم إلى آلاف المتعلمين الذين يتحدثون لغتهم الجديدة بالفعل.',
    'cta.button': 'ابدأ التعلم اليوم',

    'footer.slogan': 'تعلم اللغات للتواصل الحقيقي',
    'footer.company': 'الشركة',
    'footer.resources': 'الموارد',
    'footer.support': 'الدعم',
    'footer.rights': '© 2024 لينغوفا. جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.mission': 'في لينغوفا، نمكن المتعلمين حول العالم من التواصل بثقة، واحتضان الثقافات المتنوعة، واكتساب المهارات اللازمة للنجاح في عالم مترابط.',

    // Footer Links
    'footer.links.careers': 'وظائف',
    'footer.links.press': 'صحافة',
    'footer.links.contact': 'اتصل بنا',
    'footer.links.partners': 'شركاء',
    'footer.links.blog': 'مدونة',
    'footer.links.placementTest': 'اختبار تحديد المستوى',
    'footer.links.methodology': 'المنهجية',
    'footer.links.help': 'مركز المساعدة',
    'footer.links.faq': 'أسئلة شائعة',
    'footer.links.community': 'المجتمع',
    'footer.links.feedback': 'ملاحظات',
    'footer.links.security': 'الأمان',

    // Courses Preview
    'courses.popular.title': 'دورات اللغات الأكثر طلباً',
    'courses.popular.subtitle': 'استكشف دوراتنا المنظمة الأكثر طلباً والمصممة لتأخذك من المبتدئ تماماً إلى الطلاقة.',
    'courses.curriculum': 'منهجنا',
    'courses.viewSyllabus': 'عرض المنهج',
    'courses.preview.english.title': 'الإنجليزية للمبتدئين (A1)',
    'courses.preview.english.desc': 'ابدأ رحلتك في الإنجليزية مع القواعد والمفردات الأساسية.',
    'courses.preview.french.title': 'الفرنسية المتوسطة (B2)',
    'courses.preview.french.desc': 'أتقن تراكيب الجمل المعقدة وشارك في محادثات بطلاقة.',
    'courses.preview.arabic.title': 'العربية المتقدمة (C1)',
    'courses.preview.arabic.desc': 'تعمق في الأدب العربي والثقافة والتواصل المتقدم.',
    'courses.metrics.lessons': 'درس',
    'courses.metrics.hours': 'ساعة',
    'courses.metrics.students': 'طلاب',
    'courses.metrics.certified': 'معتمد',

    // Live Classes Section (Home)
    'liveClasses.section.title': 'دروس مباشرة مع معلمين حقيقيين',
    'liveClasses.section.subtitle': 'عش تجربة تعلم لغة غامرة مع متحدثين أصليين. مارس المحادثة، واحصل على ملاحظات فورية.',
    'liveClasses.banner.join': 'انضم لـ 150+',
    'liveClasses.banner.liveNow': 'مباشر الآن',
    'liveClasses.feature.smallGroups': 'جلسات مجموعات صغيرة',
    'liveClasses.feature.smallGroups.desc': '6 طلاب كحد أقصى لاهتمام وملاحظات مخصصة.',
    'liveClasses.feature.interactive': 'دروس تفاعلية 60 دقيقة',
    'liveClasses.feature.interactive.desc': 'ممارسة محادثة منظمة مع تصحيحات في الوقت الفعلي.',
    'liveClasses.feature.flexible': 'جدولة مرنة',
    'liveClasses.feature.flexible.desc': 'احجز دروساً على مدار الساعة لتناسب نمط حياتك.',
    'liveClasses.cta': 'ابدأ التعلم الآن',

    // Custom Package Section
    'customPackage.tag': 'مسار تعليمي مخصص',
    'customPackage.title': 'ابنِ باقتك',
    'customPackage.title.highlight': 'اللغوية المثالية',
    'customPackage.subtitle': "حدد أهدافك وجدولك الزمني. سنصمم منهجاً يناسب حياتك ويعظم طلاقتك اللغوية.",
    'customPackage.vip.trigger.title': 'دروس خاصة',
    'customPackage.vip.trigger.subtitle': 'معلم خاص',
    'customPackage.duration': 'المدة',
    'customPackage.sessions': 'الجلسات',
    'customPackage.month': 'شهر',
    'customPackage.sessionsUnit': 'جلسات/أسبوع',
    'customPackage.mostPopular': 'الأكثر شعبية',
    'customPackage.totalPrice': 'السعر الإجمالي',
    'customPackage.programFor': 'برنامج لمدة',
    'customPackage.perWeek': 'جلسات في الأسبوع',
    'customPackage.sessionLength': '60 دقيقة / جلسة',
    'customPackage.startNow': 'ابدأ الآن',
    'customPackage.vip.modal.title': 'باقة VIP',
    'customPackage.vip.modal.trial': 'جرب الجلسة الأولى',
    'customPackage.vip.modal.free': 'مجاناً',
    'customPackage.vip.feature.flexibility': 'مرونة في المواعيد',
    'customPackage.vip.feature.personalized': 'نهج مخصص',
    'customPackage.vip.feature.tracking': 'متابعة مخصصة',
    'customPackage.vip.cta': 'ابدأ الآن',

    // Stats Section (Home)
    'stats.expertTutors': 'معلمون خبراء',
    'stats.students': 'طلاب',
    'stats.liveDaily': 'دروس مباشرة يومياً',

    // Courses Page
    'coursesPage.title': 'دوراتنا',
    'coursesPage.subtitle': 'اكتشف برامج لغوية منظمة مصممة لمساعدتك على التواصل',
    'coursesPage.filter.language': 'اللغة',
    'coursesPage.filter.level': 'المستوى',
    'coursesPage.filter.all': 'الكل',
    'coursesPage.level.beginner': 'مبتدئ',
    'coursesPage.level.intermediate': 'متوسط',
    'coursesPage.level.advanced': 'متقدم',
    'coursesPage.lessons': 'درس',
    'coursesPage.hours': 'ساعة',

    'liveClassesPage.title': 'الدروس المباشرة',
    'liveClassesPage.subtitle': 'تعلم مع معلمين مؤهلين في جلسات تفاعلية',
    'liveClassesPage.teachers.title': 'تعرف على معلمينا',
    'liveClassesPage.schedule.title': 'الدروس القادمة',
    'liveClassesPage.book': 'احجز الدرس',
    'liveClassesPage.viewProfile': 'عرض الملف',
    'liveClassesPage.header.tag': 'تعلم مباشر',
    'liveClassesPage.header.title.start': 'أتقن اللغات مع',
    'liveClassesPage.header.title.highlight': 'خبراء ناطقين بها',
    'liveClassesPage.header.subtitle': 'انضم إلى دروس في مجموعات صغيرة، ومارس المحادثة الحقيقية، واحصل على ملاحظات مخصصة من معلمين معتمدين.',
    'liveClassesPage.header.findClass': 'ابحث عن درس',
    'liveClassesPage.header.howItWorks': 'كيف يعمل',
    'liveClassesPage.filter.title': 'جد معلمك المثالي',
    'liveClassesPage.filter.language': 'اللغة',
    'liveClassesPage.filter.specialization': 'التخصص',
    'liveClassesPage.filter.apply': 'تطبيق الفلاتر',
    'liveClassesPage.filter.allLanguages': 'كل اللغات',
    'liveClassesPage.filter.anySpecialization': 'أي تخصص',
    'liveClassesPage.teachers.topRated': 'المعلمين الأعلى تقييماً',
    'liveClassesPage.schedule.available': 'الدروس المتاحة',
    'liveClassesPage.schedule.spotsLeft': 'مقاعد متبقية',
    'liveClassesPage.schedule.with': 'مع',
    'liveClassesPage.specialization.business': 'أعمال',
    'liveClassesPage.specialization.examPrep': 'تحضير للامتحانات',
    'liveClassesPage.specialization.conversation': 'محادثة',

    'aboutPage.title': 'عن لينغوفا',
    'aboutPage.mission.title': 'مهمتنا',
    'aboutPage.mission.description': 'جعل تعليم اللغات عالي الجودة متاحاً للجميع في كل مكان.',
    'aboutPage.vision.title': 'رؤيتنا',
    'aboutPage.vision.description': 'عالم لا تحد فيه حواجز اللغة من التواصل البشري.',
    'aboutPage.values.title': 'قيمنا',
    'aboutPage.values.quality': 'تعليم عالي الجودة',
    'aboutPage.values.quality.desc': 'لا نتنازل أبداً عن الجودة.',
    'aboutPage.values.human': 'التواصل البشري',
    'aboutPage.values.human.desc': 'معلمون حقيقيون، محادثات حقيقية.',
    'aboutPage.values.accessibility': 'سهولة الوصول',
    'aboutPage.values.accessibility.desc': 'تعلم اللغات للجميع.',

    'dashboard.welcome': 'مرحباً بعودتك',
    'dashboard.progress': 'تقدمك',
    'dashboard.nextLesson': 'الدرس التالي',
    'dashboard.upcomingClass': 'الدرس المباشر القادم',
    'dashboard.continue': 'متابعة التعلم',
    'dashboard.join': 'انضم للدرس',
    'dashboard.courses': 'دوراتك',
    'dashboard.streak': 'أيام متتالية',
    'dashboard.completed': 'دروس مكتملة',
    'dashboard.hours': 'ساعات تعلم',
    'dashboard.level': 'المستوى',
    'dashboard.xp': 'نقطة خبرة',
    'dashboard.streakLabel': 'أيام متتالية',
    'dashboard.dailyGoal': 'الهدف اليومي',
    'dashboard.leagueRank': 'تصنيف الدوري',
    'dashboard.badges': 'شارات',
    'dashboard.inProgress': 'قيد التقدم',
    'dashboard.continueLesson': 'متابعة الدرس',
    'dashboard.dailyChallenge': 'التحدي اليومي',
    'dashboard.achievements': 'الإنجازات',
    'dashboard.viewAll': 'عرض الكل',
    'dashboard.upcoming': 'الدرس المباشر القادم',
    'dashboard.joinWaiting': 'انضم لغرفة الانتظار',
    'dashboard.welcomeBack': 'مرحباً بعودتك،',
    'dashboard.motivation': "أنت في قمة نشاطك! واصل العمل الرائع في تعلم الإنجليزية للأعمال.",

    // Auth
    'auth.backToHome': 'العودة للرئيسية',
    'auth.login.title': 'مرحباً بعودتك',
    'auth.login.subtitle': 'سجل الدخول للمتابعة',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.rememberMe': 'تذكرني',
    'auth.forgotPassword': 'نسيت كلمة المرور؟',
    'auth.signIn': 'تسجيل الدخول',
    'auth.or': 'أو',
    'auth.continueGoogle': 'المتابعة باستخدام Google',
    'auth.noAccount': "ليس لديك حساب؟",
    'auth.signUp': 'إنشاء حساب',
    'auth.signup.title': 'أنشئ حسابك',
    'auth.signup.subtitle': 'ابدأ رحلة تعلم اللغة اليوم',
    'auth.fullName': 'الاسم الكامل',
    'auth.confirmPassword': 'تأكيد كلمة المرور',
    'auth.agreeTerm': 'أوافق على',
    'auth.terms': 'شروط الخدمة',
    'auth.and': 'و',
    'auth.privacy': 'سياسة الخصوصية',
    'auth.createAccount': 'إنشاء حساب',
    'auth.googleSignUp': 'التسجيل باستخدام Google',
    'auth.hasAccount': 'لديك حساب بالفعل؟',
    'auth.signInLink': 'تسجيل الدخول',

    // Stats Section
    'stats.confidence': 'يكتسب المتعلمون الثقة الشفهية في 8 أسابيع',
    'stats.tutors': 'معلمون معتمدون في الإنجليزية والفرنسية',
    'stats.countries': 'دولة ممثلة في مجتمع لينغوفا',

    // Testimonials
    'testimonials.label': 'قصص الطلاب',
    'testimonials.title': 'تجربة متميزة يختارها المتعلمون الطموحون',
    'testimonials.subtitle': 'من الدار البيضاء إلى باريس، يختار المتعلمون لينغوفا للتدريب المخصص والتقدم الملموس.',
    'testimonials.role.professional': 'محترف',
    'testimonials.role.student': 'طالب',
    'testimonials.role.hsStudent': 'طالب ثانوي',

    // Courses Section
    'courses.viewAll': 'عرض جميع الدورات',
    'courses.successRate': 'معدل نجاح الطلاب',
    'courses.graduates': 'خريج',
    'courses.exploreCurriculum': 'استكشف المنهج',

    // Live Classes Section

    'liveClasses.ui.recording': 'تسجيل مباشر',
    'liveClasses.ui.teacher': 'معلم',
    'liveClasses.badge.topRated': 'الأعلى تقييماً',
    'liveClasses.badge.mentors': 'موجهين',

    // Methodology Page
    'methodology.hero.title': 'تعلُّم علمي. نتائج ملموسة.',
    'methodology.hero.subtitle': 'نُوَفِّق بين الذكاء الاصطناعي القابل للتكيّف وتعاطف المعلمين المعتمدين لتوفير تجربة تعليمية سريعة وقابلة للقياس وإنسانية.',
    'methodology.cta.primary': 'اختبر مستواي — مجاناً',

    'methodology.step1.title': 'قيِّم مستواك',
    'methodology.step2.title': 'منهج منظم',
    'methodology.step3.title': 'ممارسة مباشرة',
    'methodology.step4.title': 'تطبيق في الواقع',

    // Help Center Page
    'helpCenter.title': 'مركز مساعدة لينغوفا',
    'helpCenter.subtitle': 'ابحث عن إجابات، وحل المشكلات، واحصل على الدعم لتجربتك في لينغوفا.',
    'helpCenter.searchPlaceholder': 'ابحث عن مساعدة (دروس، مدفوعات، حساب…)',

    // Help Center Categories
    'helpCenter.categories.gettingStarted.title': 'البدء',
    'helpCenter.categories.gettingStarted.desc': 'تعرف على كيفية إنشاء حساب والبدء في التعلم.',
    'helpCenter.categories.booking.title': 'حجز الدروس',
    'helpCenter.categories.booking.desc': 'تعرف على كيفية حجز، أو إعادة جدولة، أو إلغاء الدروس.',
    'helpCenter.categories.payments.title': 'المدفوعات والفواتير',
    'helpCenter.categories.payments.desc': 'معلومات حول الاشتراكات والمدفوعات.',
    'helpCenter.categories.technical.title': 'الدعم الفني',
    'helpCenter.categories.technical.desc': 'إصلاح مشكلات تسجيل الدخول أو المشكلات الفنية.',
    'helpCenter.categories.teachers.title': 'المعلمون والدروس',
    'helpCenter.categories.teachers.desc': 'تعرف على كيفية عمل دروس لينغوفا المباشرة.',
    'helpCenter.categories.account.title': 'إعدادات الحساب',
    'helpCenter.categories.account.desc': 'إدارة ملفك الشخصي وتفضيلاتك.',

    // Help Center FAQ
    'helpCenter.faq.title': 'الأسئلة الشائعة',
    'helpCenter.faq.q1': 'كيف أحجز درساً؟',
    'helpCenter.faq.a1': 'انتقل إلى صفحة الدروس المباشرة، واختر جلسة، وانقر على "حجز الدرس".',
    'helpCenter.faq.q2': 'هل يمكنني إلغاء درس؟',
    'helpCenter.faq.a2': 'نعم، يمكن إلغاء الدروس قبل الوقت المحدد من لوحة التحكم الخاصة بك.',
    'helpCenter.faq.q3': 'كيف تعمل الدروس المباشرة؟',
    'helpCenter.faq.a3': 'دروس لينغوفا المباشرة هي جلسات في مجموعات صغيرة يقودها معلمون معتمدون في الوقت الفعلي.',
    'helpCenter.faq.q4': 'كيف أغير كلمة المرور الخاصة بي؟',
    'helpCenter.faq.a4': 'انتقل إلى إعدادات الحساب واختر تغيير كلمة المرور.',
    'helpCenter.faq.q5': 'هل أحتاج إلى برامج خاصة؟',
    'helpCenter.faq.a5': 'لا، تعمل الدروس مباشرة في متصفحك.',
    'helpCenter.faq.q6': 'ما هي اللغات التي تعلمها لينغوفا؟',
    'helpCenter.faq.a6': 'تقدم لينغوفا حالياً دورات في الإنجليزية، والفرنسية، والعربية.',

    // Help Center Contact Support
    'helpCenter.contact.title': 'هل ما زلت بحاجة إلى المساعدة؟',
    'helpCenter.contact.subtitle': 'فريقنا هنا لدعمك.',
    'helpCenter.contact.button': 'اتصل بالدعم',

    // Help Center Quick Links
    'helpCenter.quickLinks.title': 'مواضيع المساعدة الشائعة',
    'helpCenter.quickLinks.link1': 'حجز درس',
    'helpCenter.quickLinks.link2': 'طرق الدفع',
    'helpCenter.quickLinks.link3': 'مشكلات فنية',
    'helpCenter.quickLinks.link4': 'إعادة تعيين كلمة المرور',
    'helpCenter.quickLinks.link5': 'الانضمام إلى الدروس المباشرة',

    // Live Classes Redesign
    'liveClassesNew.hero.badge': 'جلسات إنجليزية تفاعلية مباشرة',
    'liveClassesNew.hero.titlePart1': 'أتقن الإنجليزية مع',
    'liveClassesNew.hero.titlePart2': 'دروس تفاعلية مباشرة',
    'liveClassesNew.hero.subtitle': 'انضم إلى جلسات في الوقت الفعلي مع معلمين معتمدين. تحدث، تدرب، وتحسن — مباشرة.',
    'liveClassesNew.hero.cta.primary': 'انضم إلى درس مباشر',
    'liveClassesNew.hero.cta.secondary': 'عرض الجدول الزمني',

    'liveClassesNew.howItWorks.title': 'كيف يعمل',
    'liveClassesNew.howItWorks.step1.title': 'اختر مستواك',
    'liveClassesNew.howItWorks.step1.desc': 'حدد الدرس الذي يتطابق مع مستوى كفاءتك الحالي في الإنجليزية.',
    'liveClassesNew.howItWorks.step2.title': 'انضم إلى الجلسة المباشرة',
    'liveClassesNew.howItWorks.step2.desc': 'تواصل مع معلمك وزملائك في فصلنا الافتراضي.',
    'liveClassesNew.howItWorks.step3.title': 'تدرب واحصل على ملاحظات',
    'liveClassesNew.howItWorks.step3.desc': 'تحدث بنشاط واحصل على تصحيحات في الوقت الفعلي من الخبراء.',

    'liveClassesNew.teachers.title': 'تعرف على معلمينا',
    'liveClassesNew.teachers.viewProfile': 'عرض الملف الشخصي',

    'liveClassesNew.schedule.title': 'جدول الدروس',
    'liveClassesNew.schedule.level': 'المستوى',
    'liveClassesNew.schedule.date': 'التاريخ',
    'liveClassesNew.schedule.time': 'الوقت',
    'liveClassesNew.schedule.teacher': 'المعلم',
    'liveClassesNew.schedule.bookNow': 'احجز الآن',

    'liveClassesNew.testimonials.title': 'قصص نجاح الطلاب',

    'liveClassesNew.pricing.title': 'أسعار بسيطة وشفافة',
    'liveClassesNew.pricing.mostPopular': 'الأكثر شعبية',
    'liveClassesNew.pricing.basic.title': 'الأساسي',
    'liveClassesNew.pricing.basic.price': '490 MAD / $49',
    'liveClassesNew.pricing.basic.period': '/شهر',
    'liveClassesNew.pricing.basic.features': '4 دروس مباشرة شهرياً,الوصول إلى المجتمع,دعم عادي',
    'liveClassesNew.pricing.basic.cta': 'احصل على الأساسي',
    'liveClassesNew.pricing.pro.title': 'المتقدم',
    'liveClassesNew.pricing.pro.price': '890 MAD / $89',
    'liveClassesNew.pricing.pro.period': '/شهر',
    'liveClassesNew.pricing.pro.features': '8 دروس مباشرة شهرياً,أولوية في الجدولة,جلسة ملاحظات فردية,دعم متميز',
    'liveClassesNew.pricing.pro.cta': 'احصل على المتقدم',
    'liveClassesNew.pricing.premium.title': 'بريميوم',
    'liveClassesNew.pricing.premium.price': '1490 MAD / $149',
    'liveClassesNew.pricing.premium.period': '/شهر',
    'liveClassesNew.pricing.premium.features': 'دروس مباشرة غير محدودة,موجه مخصص,تتبع تقدم متقدم,دعم VIP على مدار الساعة',
    'liveClassesNew.pricing.premium.cta': 'احصل على بريميوم',
  },
}

// Provider component
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('lingova-language') as Language
    if (savedLanguage && ['en', 'fr', 'ar'].includes(savedLanguage)) {
      setLanguageState(savedLanguage)
    }
  }, [])

  // Update document direction and language when language changes
  useEffect(() => {
    document.documentElement.dir = languageDirection[language]
    document.documentElement.lang = language

    // Apply Arabic font class
    if (language === 'ar') {
      document.body.classList.add('font-arabic')
    } else {
      document.body.classList.remove('font-arabic')
    }
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('lingova-language', lang)
  }

  const t = (key: string): string => {
    const keys = key.split('.')
    let current: any = translations[language]

    // Support for flat keys first (optimization)
    if (current[key]) return current[key]

    // Fallback to English if translation missing
    if (!current[key] && language !== 'en' && translations['en'][key]) {
      return translations['en'][key]
    }

    return current[key] || key
  }

  const value: LanguageContextType = {
    language,
    setLanguage,
    direction: languageDirection[language],
    t,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

// Hook to use language context
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
