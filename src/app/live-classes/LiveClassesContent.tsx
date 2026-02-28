'use client'

import React, { useState, useMemo, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import Modal from '@/components/ui/Modal'
import {
    ArrowRight, Calendar, Clock,
    Target, MessageCircle, Star, Check, Users,
    ChevronLeft, ChevronRight, ChevronDown, Award, Zap, Shield, Loader2
} from 'lucide-react'

// --- MOCK DATA FOR ADVANCED FILTERS & SCHEDULE ---
const TEACHERS = [
    { id: 't6', name: 'Emily', specialization: 'Business English + American Accent', language: 'English', image: '/images/teachers/emily.jpg', initial: 'E', gradient: 'from-pink-400 to-rose-500', bio: 'Emily is a certified American English instructor with over 10 years of experience helping professionals, entrepreneurs, and international students master Business English and American communication skills.\n\nShe specializes in transforming intermediate learners into confident speakers who can lead meetings, deliver presentations, negotiate effectively, and communicate fluently in corporate environments.\n\nEmily has worked with executives, startup founders, and university students preparing for international careers. Her teaching style is structured, results-driven, and highly interactive, focusing on real-world communication rather than textbook English.\n\nAt Lingova, she leads our premium Business English and Fluency Programs, guiding students to speak naturally, professionally, and confidently in any situation.' },
    { id: 't1', name: 'Lamyae', specialization: 'Communication & Business', language: 'English', image: '/images/teachers/lamyae.png', initial: 'L', gradient: 'from-indigo-400 to-purple-500', bio: 'A native-level expert dedicated to your progress in Communication & Business English, focused on interactive and practical learning.' },
    { id: 't2', name: 'Nezar', specialization: 'English Grammar', language: 'English', image: '/images/teachers/nezar-rouane.jpg', initial: 'N', gradient: 'from-blue-400 to-cyan-500', bio: 'Specialist in English Grammar with a passion for building strong language foundations through clear explanations and structured exercises.' },
    { id: 't3', name: 'Moncef', specialization: 'French & Conversation', language: 'French', image: '/images/teachers/moncef-soufiani.jpg', initial: 'M', gradient: 'from-emerald-400 to-teal-500', bio: 'Dedicated French instructor focusing on immersive conversation and cultural fluency to help you speak confidently.' },
    { id: 't4', name: 'Hafsa', specialization: 'Business English', language: 'English', initial: 'H', gradient: 'from-rose-400 to-orange-500', bio: 'Experienced Business English coach helping professionals succeed in global environments and corporate networking.' },
    { id: 't5', name: 'Fatima', specialization: 'Arabic for Travel', language: 'Arabic', initial: 'F', gradient: 'from-amber-400 to-orange-500', bio: 'Native Arabic speaker specializing in practical conversation and travel vocabulary to make your trips enjoyable.' }
]

const DATES = [
    { day: 'MON', date: '23' },
    { day: 'TUE', date: '24' },
    { day: 'WED', date: '25' },
    { day: 'THU', date: '26' },
    { day: 'FRI', date: '27' },
    { day: 'SAT', date: '28' },
    { day: 'SUN', date: '29' },
]

// Massive expanded schedule covering different days, languages, levels
const RAW_SCHEDULE = [
    // MON
    { id: '1', day: 'MON', time: '09:00', title: 'English Conversation Club', level: 'INTERMEDIATE', teacher: 'Lamyae', lang: 'English', spec: 'Conversation', spots: 2, totalSpots: 6, duration: 60, price: 15 },
    { id: '2', day: 'MON', time: '11:00', title: 'French Essentials', level: 'BEGINNER', teacher: 'Moncef', lang: 'French', spec: 'Grammar', spots: 4, totalSpots: 6, duration: 45, price: 12 },
    { id: '3', day: 'MON', time: '14:00', title: 'Arabic for Travel', level: 'BEGINNER', teacher: 'Fatima', lang: 'Arabic', spec: 'Conversation', spots: 1, totalSpots: 4, duration: 60, price: 18 },
    { id: '4', day: 'MON', time: '18:00', title: 'Business English Workshop', level: 'ADVANCED', teacher: 'Hafsa', lang: 'English', spec: 'Business English', spots: 5, totalSpots: 8, duration: 60, price: 20 },
    { id: '5', day: 'MON', time: '20:00', title: 'English Grammar Mastery', level: 'BEGINNER', teacher: 'Nezar', lang: 'English', spec: 'Grammar', spots: 2, totalSpots: 6, duration: 45, price: 10 },
    // TUE
    { id: '6', day: 'TUE', time: '09:00', title: 'Pronunciation Training', level: 'INTERMEDIATE', teacher: 'Lamyae', lang: 'English', spec: 'Conversation', spots: 3, totalSpots: 6, duration: 45, price: 15 },
    { id: '7', day: 'TUE', time: '14:00', title: 'French Conversation', level: 'INTERMEDIATE', teacher: 'Moncef', lang: 'French', spec: 'Conversation', spots: 2, totalSpots: 6, duration: 60, price: 16 },
    { id: '8', day: 'TUE', time: '18:00', title: 'Advanced Business English', level: 'ADVANCED', teacher: 'Hafsa', lang: 'English', spec: 'Business English', spots: 1, totalSpots: 5, duration: 60, price: 20 },
    { id: '9', day: 'TUE', time: '20:00', title: 'Modern Standard Arabic', level: 'INTERMEDIATE', teacher: 'Fatima', lang: 'Arabic', spec: 'Grammar', spots: 4, totalSpots: 6, duration: 60, price: 18 },
    // WED
    { id: '10', day: 'WED', time: '10:00', title: 'English Foundation', level: 'BEGINNER', teacher: 'Nezar', lang: 'English', spec: 'Grammar', spots: 6, totalSpots: 6, duration: 45, price: 10 },
    { id: '11', day: 'WED', time: '14:00', title: 'DELF Preparation', level: 'ADVANCED', teacher: 'Moncef', lang: 'French', spec: 'Business English', spots: 2, totalSpots: 4, duration: 90, price: 25 },
    { id: '12', day: 'WED', time: '18:00', title: 'English Conversation Club', level: 'INTERMEDIATE', teacher: 'Lamyae', lang: 'English', spec: 'Conversation', spots: 1, totalSpots: 6, duration: 60, price: 15 },
    { id: '13', day: 'WED', time: '20:00', title: 'Arabic Conversation', level: 'ADVANCED', teacher: 'Fatima', lang: 'Arabic', spec: 'Conversation', spots: 3, totalSpots: 6, duration: 60, price: 18 },
    // THU
    { id: '14', day: 'THU', time: '09:00', title: 'Business Communications', level: 'ADVANCED', teacher: 'Hafsa', lang: 'English', spec: 'Business English', spots: 5, totalSpots: 8, duration: 60, price: 20 },
    { id: '15', day: 'THU', time: '11:00', title: 'French Essentials', level: 'BEGINNER', teacher: 'Moncef', lang: 'French', spec: 'Grammar', spots: 1, totalSpots: 6, duration: 45, price: 12 },
    { id: '16', day: 'THU', time: '18:00', title: 'English Grammar Workshop', level: 'INTERMEDIATE', teacher: 'Nezar', lang: 'English', spec: 'Grammar', spots: 4, totalSpots: 6, duration: 60, price: 14 },
    // FRI
    { id: '17', day: 'FRI', time: '10:00', title: 'English Casual Chat', level: 'BEGINNER', teacher: 'Lamyae', lang: 'English', spec: 'Conversation', spots: 6, totalSpots: 8, duration: 45, price: 10 },
    { id: '18', day: 'FRI', time: '15:00', title: 'French Slang & Idioms', level: 'INTERMEDIATE', teacher: 'Moncef', lang: 'French', spec: 'Conversation', spots: 2, totalSpots: 6, duration: 60, price: 16 },
    { id: '19', day: 'FRI', time: '19:00', title: 'Arabic for Travel', level: 'BEGINNER', teacher: 'Fatima', lang: 'Arabic', spec: 'Conversation', spots: 1, totalSpots: 4, duration: 60, price: 18 },
    // SAT
    { id: '20', day: 'SAT', time: '10:00', title: 'Weekend English Immersive', level: 'INTERMEDIATE', teacher: 'Nezar', lang: 'English', spec: 'Grammar', spots: 3, totalSpots: 8, duration: 90, price: 20 },
    { id: '21', day: 'SAT', time: '12:00', title: 'French DELF Training', level: 'ADVANCED', teacher: 'Moncef', lang: 'French', spec: 'Business English', spots: 2, totalSpots: 4, duration: 90, price: 25 },
    { id: '22', day: 'SAT', time: '16:00', title: 'Business Presentation Skills', level: 'ADVANCED', teacher: 'Hafsa', lang: 'English', spec: 'Business English', spots: 4, totalSpots: 6, duration: 60, price: 22 },
    // SUN
    { id: '23', day: 'SUN', time: '11:00', title: 'Sunday English Club', level: 'BEGINNER', teacher: 'Lamyae', lang: 'English', spec: 'Conversation', spots: 5, totalSpots: 8, duration: 60, price: 15 },
    { id: '24', day: 'SUN', time: '14:00', title: 'Arabic Reading Practice', level: 'INTERMEDIATE', teacher: 'Fatima', lang: 'Arabic', spec: 'Grammar', spots: 2, totalSpots: 6, duration: 60, price: 16 },
]

const TESTIMONIALS = [
    { id: 1, name: 'Sarah M.', initial: 'S', gradient: 'from-pink-400 to-rose-500', review: 'The interactive sessions are incredible. I improved my speaking confidence in just 3 weeks!' },
    { id: 2, name: 'Khalid A.', initial: 'K', gradient: 'from-blue-400 to-indigo-500', review: 'Finally a platform that focuses on real conversation rather than just boring grammar exercises.' },
    { id: 3, name: 'Elena R.', initial: 'E', gradient: 'from-emerald-400 to-teal-500', review: 'My teacher Nezar is fantastic. The small groups ensure everyone gets to participate actively.' },
]

export default function LiveClassesContent() {
    const { t } = useLanguage()
    const router = useRouter()

    // --- ANIMATION HOOKS ---
    const heroRef = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    })

    // Parallax values
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])

    // --- STATE ---
    const [selectedDay, setSelectedDay] = useState(DATES[2].day) // Default to WED
    const [filterLang, setFilterLang] = useState('All Languages')
    const [filterSpec, setFilterSpec] = useState('Any Specialization')

    const [tempFilterLang, setTempFilterLang] = useState('All Languages')
    const [tempFilterSpec, setTempFilterSpec] = useState('Any Specialization')

    const [isFiltering, setIsFiltering] = useState(false)

    // Booking Modal State
    const [bookingModalOpen, setBookingModalOpen] = useState(false)
    const [selectedSession, setSelectedSession] = useState<typeof RAW_SCHEDULE[0] | null>(null)
    const [isConfirming, setIsConfirming] = useState(false)

    // Teacher Profile Modal State
    const [teacherModalOpen, setTeacherModalOpen] = useState(false)
    const [selectedTeacherProfile, setSelectedTeacherProfile] = useState<typeof TEACHERS[0] | null>(null)

    // Derived Data
    const filteredSchedule = useMemo(() => {
        return RAW_SCHEDULE.filter(s => {
            if (s.day !== selectedDay) return false
            if (filterLang !== 'All Languages' && s.lang !== filterLang) return false
            if (filterSpec !== 'Any Specialization' && s.spec !== filterSpec) return false
            return true
        }).sort((a, b) => a.time.localeCompare(b.time))
    }, [selectedDay, filterLang, filterSpec])

    // --- HANDLERS ---
    const handleApplyFilters = () => {
        setIsFiltering(true)
        setTimeout(() => {
            setFilterLang(tempFilterLang)
            setFilterSpec(tempFilterSpec)
            setIsFiltering(false)
        }, 400) // fake loading delay for premium feel
    }

    const handleDayChange = (day: string) => {
        setIsFiltering(true)
        setSelectedDay(day)
        setTimeout(() => {
            setIsFiltering(false)
        }, 300)
    }

    const handleOpenBooking = (session: typeof RAW_SCHEDULE[0]) => {
        setSelectedSession(session)
        setBookingModalOpen(true)
    }

    const handleConfirmBooking = () => {
        setIsConfirming(true)
        setTimeout(() => {
            setIsConfirming(false)
            setBookingModalOpen(false)
            alert("Booking confirmed successfully!")
        }, 1200)
    }

    return (
        <div className="min-h-screen bg-[#FBFBFC] flex flex-col font-sans relative">

            {/* --- BOOKING MODAL --- */}
            <Modal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} title="Confirm Your Booking">
                {selectedSession && (
                    <div className="flex flex-col gap-6">
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col gap-1">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-xl text-slate-900 tracking-tight">{selectedSession.title}</h3>
                                <span className={`py-1 px-2.5 rounded-[6px] text-[10px] font-bold uppercase tracking-widest ${selectedSession.level === 'INTERMEDIATE' ? 'bg-[#FFF9EB] text-[#D89F00]' :
                                    selectedSession.level === 'BEGINNER' ? 'bg-[#F2FBF6] text-[#22A06B]' :
                                        'bg-[#F3E8FF] text-[#9333EA]'
                                    }`}>
                                    {selectedSession.level}
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm mb-4">You are about to book a live interactive session. Please review the details below.</p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Teacher</span>
                                    <span className="font-semibold text-slate-800 flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-[#5B7FE0] flex items-center justify-center text-[8px] text-white font-bold">{selectedSession.teacher.charAt(0)}</div>
                                        {selectedSession.teacher}
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Language / Type</span>
                                    <span className="font-semibold text-slate-800">{selectedSession.lang} • {selectedSession.spec}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Time & Date</span>
                                    <span className="font-semibold text-slate-800">{selectedSession.day} at {selectedSession.time} ({selectedSession.duration} min)</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Availability</span>
                                    <span className="font-semibold text-rose-500">{selectedSession.spots} spots remaining</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-2 mb-4">
                            <span className="text-slate-500 font-medium">Session Price</span>
                            <span className="text-2xl font-black text-slate-900">{selectedSession.price * 10} MAD / ${selectedSession.price}<span className="text-sm font-medium text-slate-400">/class</span></span>
                        </div>

                        <Button
                            onClick={handleConfirmBooking}
                            disabled={isConfirming}
                            className="w-full h-14 bg-gradient-to-r from-[#5B7FE0] to-[#4A6CD0] hover:from-[#4A6CD0] hover:to-[#3b59ba] text-white rounded-[16px] font-bold text-lg shadow-[0_8px_20px_rgba(91,127,224,0.3)] hover:shadow-[0_12px_25px_rgba(91,127,224,0.4)] transition-all transform hover:-translate-y-0.5 flex justify-center items-center"
                        >
                            {isConfirming ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Confirm & Pay'}
                        </Button>
                        <p className="text-center text-xs text-slate-400 mt-[-8px]">Cancel for free up to 24 hours in advance.</p>
                    </div>
                )
                }
            </Modal >

            {/* --- TEACHER PROFILE MODAL --- */}
            < Modal isOpen={teacherModalOpen} onClose={() => setTeacherModalOpen(false)} title="Teacher Profile" >
                {selectedTeacherProfile && (
                    <div className="flex flex-col items-center">
                        <div className="w-28 h-28 rounded-full overflow-hidden mb-6 ring-4 ring-slate-100 shadow-lg">
                            {selectedTeacherProfile.image ? (
                                <img src={selectedTeacherProfile.image} alt={selectedTeacherProfile.name} className="w-full h-full object-cover relative z-10" />
                            ) : (
                                <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${selectedTeacherProfile.gradient} text-white font-bold text-3xl relative z-10`}>
                                    {selectedTeacherProfile.initial}
                                </div>
                            )}
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">{selectedTeacherProfile.name}</h3>
                        <p className="text-[#5B7FE0] font-semibold mb-6 flex items-center justify-center gap-2">
                            <Award className="w-5 h-5" /> {selectedTeacherProfile.specialization}
                        </p>

                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 w-full text-left">
                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Professional Bio</h4>
                            <div className="text-slate-600 leading-relaxed font-medium space-y-4">
                                {selectedTeacherProfile.bio.split('\n\n').map((paragraph, idx) => (
                                    <p key={idx}>{paragraph}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal >


            {/* 1. HERO SECTION */}
            < section ref={heroRef} className="relative pt-24 pb-16 lg:pt-32 lg:pb-32 min-h-[600px] lg:min-h-[90vh] flex items-center overflow-hidden bg-white" >
                {/* Subtle animated background gradient */}
                < div className="absolute inset-0 z-0 bg-gradient-to-br from-[#f8fafc] via-white to-[#eff6ff] animate-[pulse_10s_ease-in-out_infinite]" />

                {/* Background Image (Full width) with Parallax */}
                < motion.div style={{ y: bgY }} className="absolute inset-0 z-0" >
                    {/* Glowing blur behind the laptop */}
                    < motion.div
                        animate={{
                            scale: [1, 1.05, 1],
                            opacity: [0.15, 0.25, 0.15]
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 blur-[120px] rounded-full hidden lg:block pointer-events-none"
                    />

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full h-full scale-[1.05] translate-x-4 lg:translate-x-20"
                    >
                        <Image
                            src="/images/live-classes-hero-new.png"
                            alt="Live Interactive Classes"
                            fill
                            priority
                            sizes="100vw"
                            className="object-cover object-right"
                        />
                    </motion.div>
                </motion.div >

                {/* Optional light gradient for extra text readability on smaller screens where the image might shift */}
                < div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/50 to-transparent lg:w-[55%]" />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-transparent to-transparent lg:hidden" />

                <motion.div style={{ y: textY }} className="container-custom relative z-20 px-4 md:px-6 w-full mt-10 lg:mt-0">
                    <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100/50 mb-6 shadow-sm"
                        >
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-xs md:text-sm font-bold tracking-widest text-blue-600 uppercase">
                                {t('liveClassesNew.hero.badge')}
                            </span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display font-bold text-4xl md:text-5xl lg:text-[58px] text-slate-900 mb-6 leading-[1.1] max-w-lg lg:max-w-[580px] mx-auto lg:mx-0"
                        >
                            {t('liveClassesNew.hero.titlePart1')} <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                {t('liveClassesNew.hero.titlePart2')}
                            </span>
                        </motion.h1>

                        {/* Subheadline */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="text-lg md:text-xl text-slate-600 mb-10 max-w-lg lg:max-w-[500px] mx-auto lg:mx-0 leading-relaxed"
                        >
                            {t('liveClassesNew.hero.subtitle')}
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                        >
                            <Button onClick={() => window.scrollTo({ top: document.getElementById('schedule')?.offsetTop, behavior: 'smooth' })} className="w-full sm:w-auto h-14 px-8 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 bg-[length:200%_auto] hover:bg-right text-white font-semibold text-lg transition-all duration-300 transform hover:-translate-y-[3px] hover:shadow-[0_15px_30px_-5px_rgba(59,130,246,0.4)] flex items-center justify-center group">
                                {t('liveClassesNew.hero.cta.primary')}
                                <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                            </Button>
                            <Button onClick={() => window.scrollTo({ top: document.getElementById('schedule')?.offsetTop, behavior: 'smooth' })} variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-full border-2 border-slate-200 text-slate-700 font-semibold text-lg bg-white/50 backdrop-blur-sm transition-all duration-300 hover:border-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:bg-blue-50/50 hover:-translate-y-[1px] group relative overflow-hidden">
                                <span className="absolute inset-0 bg-blue-50/0 group-hover:bg-blue-50/10 transition-colors duration-300" />
                                <div className="relative flex items-center justify-center">
                                    <Calendar className="mr-2 w-5 h-5 transition-colors duration-300 group-hover:text-blue-500" />
                                    {t('liveClassesNew.hero.cta.secondary')}
                                </div>
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </section >





            {/* 4. CLASS SCHEDULE SECTION - ADVANCED REDESIGN */}
            < section id="schedule" className="py-24 bg-[#FBFBFC] relative z-20" >
                <div className="container-custom px-4 md:px-6">

                    <div className="flex flex-col lg:flex-row gap-8 items-start relative">

                        {/* LEFT SIDEBAR (Sticky Filters & Top Teachers) */}
                        <div className="w-full lg:w-[340px] flex-shrink-0 flex flex-col gap-8 lg:sticky lg:top-24">

                            {/* Filter Card */}
                            <div className="bg-white rounded-[28px] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col">
                                <h3 className="font-display font-bold text-[36px] text-slate-900 mb-8 leading-[1.1] tracking-tight">Find your perfect<br />tutor</h3>

                                <div className="space-y-6 font-sans relative">
                                    <div className="flex flex-col gap-2.5">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Language</label>
                                        <div className="relative">
                                            <select
                                                value={tempFilterLang}
                                                onChange={(e) => setTempFilterLang(e.target.value)}
                                                className="w-full appearance-none bg-slate-50 border border-slate-100/80 rounded-[16px] px-5 py-4 text-slate-800 text-[15px] font-semibold focus:outline-none focus:border-[#5B7FE0] focus:ring-1 focus:ring-[#5B7FE0] transition-all cursor-pointer shadow-inner shadow-slate-100/50"
                                            >
                                                <option>All Languages</option>
                                                <option>English</option>
                                                <option>French</option>
                                                <option>Arabic</option>
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5B7FE0] pointer-events-none stroke-[2.5]" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2.5">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Specialization</label>
                                        <div className="relative">
                                            <select
                                                value={tempFilterSpec}
                                                onChange={(e) => setTempFilterSpec(e.target.value)}
                                                className="w-full appearance-none bg-slate-50 border border-slate-100/80 rounded-[16px] px-5 py-4 text-slate-800 text-[15px] font-semibold focus:outline-none focus:border-[#5B7FE0] focus:ring-1 focus:ring-[#5B7FE0] transition-all cursor-pointer shadow-inner shadow-slate-100/50"
                                            >
                                                <option>Any Specialization</option>
                                                <option>Business English</option>
                                                <option>Conversation</option>
                                                <option>Grammar</option>
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5B7FE0] pointer-events-none stroke-[2.5]" />
                                        </div>
                                    </div>

                                    <Button
                                        onClick={handleApplyFilters}
                                        disabled={isFiltering}
                                        className="w-full mt-2 bg-gradient-to-r from-[#5B7FE0] to-[#4A6CD0] hover:from-[#4A6CD0] hover:to-[#3b59ba] text-white rounded-[16px] py-6 font-bold text-[16px] shadow-[0_8px_20px_rgba(91,127,224,0.3)] hover:shadow-[0_12px_25px_rgba(91,127,224,0.4)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center disabled:opacity-80 disabled:transform-none"
                                    >
                                        {isFiltering && (tempFilterLang !== filterLang || tempFilterSpec !== filterSpec) ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Apply Filters'}
                                    </Button>
                                </div>
                            </div>

                            {/* Top Rated Teachers List */}
                            <div className="hidden lg:block">
                                <h3 className="font-display font-bold text-[26px] text-slate-900 mb-5 tracking-tight">Top Rated Teachers</h3>
                                <div className="flex flex-col gap-4">
                                    <div className="bg-white rounded-[20px] p-5 flex items-center gap-4 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 hover:border-[#5B7FE0]/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all cursor-pointer group">
                                        <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-slate-50 flex-shrink-0">
                                            <img src="/images/teachers/lamyae.png" alt="Teacher Lamyae" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-bold tracking-tight text-slate-900 text-[18px]">Lamyae</span>
                                            <span className="text-[13px] text-slate-500 font-medium mt-0.5">Specialization - Business</span>
                                        </div>
                                    </div>
                                    <div className="bg-white rounded-[20px] p-5 flex items-center gap-4 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 hover:border-[#5B7FE0]/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all cursor-pointer group">
                                        <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-slate-50 flex-shrink-0">
                                            <img src="/images/teachers/moncef-soufiani.jpg" alt="Teacher Moncef" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-bold tracking-tight text-slate-900 text-[18px]">Moncef</span>
                                            <span className="text-[13px] text-slate-500 font-medium mt-0.5">Specialization - French</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* RIGHT MAIN CONTENT (Schedule Area) */}
                        <div className="flex-1 w-full flex flex-col gap-8">

                            {/* Header (Title + Navigation) */}
                            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                                <h3 className="font-display font-bold text-[32px] text-slate-900 tracking-tight">Available Classes</h3>
                                <div className="flex items-center gap-3">
                                    <button className="w-[42px] h-[42px] flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-500 transition-all">
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button className="w-[42px] h-[42px] flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-900 transition-all">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Date Selector */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-4 overflow-x-auto pb-4 -mb-4 scrollbar-hide select-none relative mask-fade-right px-1">
                                    {DATES.map((d) => {
                                        const isActive = d.day === selectedDay;
                                        return (
                                            <button
                                                key={d.day}
                                                onClick={() => handleDayChange(d.day)}
                                                className={`flex flex-col items-center justify-center w-[84px] h-[106px] rounded-[24px] border transition-all duration-300 flex-shrink-0 relative outline-none ${isActive
                                                    ? 'bg-slate-900 border-slate-900 text-white shadow-[0_12px_24px_rgba(15,23,42,0.25)] scale-105 origin-bottom z-10'
                                                    : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm'
                                                    }`}
                                            >
                                                <span className={`text-[12px] font-bold mb-1 tracking-[0.15em] ${isActive ? 'text-white/70' : 'text-slate-400'}`}>{d.day}</span>
                                                <span className={`text-[26px] font-black tracking-tight ${isActive ? 'text-white' : 'text-slate-800'}`}>{d.date}</span>
                                                {isActive && (
                                                    <motion.div layoutId="activeDayGlow" className="absolute -inset-0.5 rounded-[26px] bg-gradient-to-b from-[#5B7FE0]/20 to-transparent pointer-events-none -z-10 blur-sm" />
                                                )}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Class List with AnimatePresence */}
                            <div className="flex flex-col gap-5 mt-4 min-h-[400px]">
                                {isFiltering ? (
                                    <div className="w-full flex flex-col items-center justify-center py-20 text-slate-400">
                                        <Loader2 className="w-8 h-8 animate-spin mb-4 text-[#5B7FE0]" />
                                        <p className="font-medium text-lg text-slate-600">Updating schedule...</p>
                                    </div>
                                ) : filteredSchedule.length === 0 ? (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="w-full flex flex-col items-center justify-center py-24 text-center bg-white/50 border border-slate-100 rounded-[24px] border-dashed"
                                    >
                                        <Target className="w-12 h-12 text-slate-300 mb-4" />
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">No sessions found</h4>
                                        <p className="text-slate-500 max-w-sm">Try adjusting your Language and Specialization filters or select a different day.</p>
                                        <Button variant="outline" onClick={() => { setFilterLang('All Languages'); setFilterSpec('Any Specialization'); setTempFilterLang('All Languages'); setTempFilterSpec('Any Specialization'); }} className="mt-6 rounded-full border-slate-300">
                                            Reset Filters
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <AnimatePresence mode="popLayout">
                                        {filteredSchedule.map((session, i) => (
                                            <motion.div
                                                layout
                                                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                                                transition={{ duration: 0.4, delay: i * 0.05, type: 'spring', bounce: 0.2 }}
                                                key={session.id}
                                                className="bg-white rounded-[28px] p-6 lg:p-7 shadow-[0_4px_24px_rgb(0,0,0,0.02)] border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:border-[#5B7FE0]/30 transition-all duration-300 group"
                                            >

                                                {/* Time & Info */}
                                                <div className="flex items-center gap-6 md:gap-8 lg:gap-10 flex-1">
                                                    {/* Time Column */}
                                                    <div className="flex flex-col items-center justify-center min-w-[76px]">
                                                        <span className="font-black tracking-tight text-2xl text-slate-900 group-hover:text-[#5B7FE0] transition-colors">{session.time}</span>
                                                        <span className="text-[13px] text-slate-500 font-semibold tracking-wide mt-1 uppercase">{session.duration} min</span>
                                                    </div>

                                                    {/* Divider line vertically */}
                                                    <div className="hidden md:block w-px h-[60px] bg-slate-200"></div>

                                                    {/* Course Details */}
                                                    <div className="flex flex-col flex-1 pb-1">
                                                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2.5">
                                                            <h4 className="font-bold text-[20px] text-slate-900 tracking-tight leading-none group-hover:text-[#5B7FE0] transition-colors">
                                                                {session.title}
                                                            </h4>
                                                            <span className={`py-1 px-2.5 rounded-[8px] border text-[10px] font-bold uppercase tracking-widest leading-none ${session.level === 'INTERMEDIATE' ? 'bg-[#FFF9EB] border-[#FDECB1] text-[#D89F00]' :
                                                                session.level === 'BEGINNER' ? 'bg-[#F2FBF6] border-[#D1F0DE] text-[#22A06B]' :
                                                                    'bg-[#F3E8FF] border-[#E9D5FF] text-[#9333EA]'
                                                                }`}>
                                                                {session.level}
                                                            </span>
                                                        </div>
                                                        <div className="text-[15px] text-slate-500 font-medium flex items-center gap-2">
                                                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                                                                {TEACHERS.find(t => t.name === session.teacher)?.image ? (
                                                                    <img src={TEACHERS.find(t => t.name === session.teacher)?.image} className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <span className="text-[10px] font-bold text-slate-400">{session.teacher.charAt(0)}</span>
                                                                )}
                                                            </div>
                                                            <span>with <span className="font-bold text-slate-700">{session.teacher}</span></span>
                                                            <span className="text-slate-300 mx-1">•</span>
                                                            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">{session.lang}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Actions (Spots + Button) */}
                                                <div className="flex flex-row items-center justify-between md:flex-col md:items-end gap-5 md:gap-4 border-t border-slate-100 pt-5 md:border-none md:pt-0 pl-1 md:pl-0">
                                                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold tracking-tight bg-white  ${session.spots <= 2 ? 'text-rose-500 bg-rose-50 border border-rose-100' : 'text-slate-600'
                                                        }`}>
                                                        <Users className={`w-[16px] h-[16px] ${session.spots <= 2 ? 'text-rose-500' : 'text-slate-400'}`} />
                                                        <span>{session.spots} <span className="hidden sm:inline">spots</span> left</span>
                                                    </div>
                                                    <Button
                                                        onClick={() => handleOpenBooking(session)}
                                                        className="bg-[#5B7FE0] hover:bg-[#4A6CD0] text-white hover:text-white rounded-[14px] px-8 h-12 text-[15px] transition-all transform hover:-translate-y-0.5 font-bold shadow-[0_4px_14px_rgba(91,127,224,0.25)] hover:shadow-[0_8px_25px_rgba(91,127,224,0.4)] whitespace-nowrap"
                                                    >
                                                        Book Class
                                                    </Button>
                                                </div>

                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                )}
                            </div>

                        </div>

                    </div>
                </div>
            </section >

            {/* 5. TESTIMONIALS SECTION */}
            < section className="py-24 bg-slate-50" >
                <div className="container-custom px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 mb-4">{t('liveClassesNew.testimonials.title')}</h2>
                        <div className="flex justify-center items-center gap-2 text-yellow-400">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {TESTIMONIALS.map((tItem, i) => (
                            <motion.div
                                key={tItem.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white rounded-[24px] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${tItem.gradient} flex items-center justify-center text-white font-bold text-lg`}>
                                        {tItem.initial}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{tItem.name}</h4>
                                        <div className="flex text-yellow-400">
                                            {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-slate-600 italic leading-relaxed">"{tItem.review}"</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section >

            {/* 3. MEET OUR TEACHERS SECTION */}
            < section className="py-24 bg-white" >
                <div className="container-custom px-4 md:px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6 text-center md:text-left">
                        <div>
                            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 mb-4">{t('liveClassesNew.teachers.title')}</h2>
                            <p className="text-slate-500 text-lg">Learn from certified, native-level experts dedicated to your progress.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {TEACHERS.map((teacher, i) => (
                            <motion.div
                                key={teacher.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white rounded-[24px] p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 border border-slate-100 transition-all duration-300 group flex flex-col items-center text-center"
                            >
                                <div className="w-24 h-24 rounded-full overflow-hidden mb-5 ring-4 ring-slate-50 shadow-inner">
                                    {teacher.image ? (
                                        <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    ) : (
                                        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${teacher.gradient} text-white font-bold text-3xl`}>
                                            {teacher.initial}
                                        </div>
                                    )}
                                </div>
                                <h4 className="font-bold text-xl text-slate-900 mb-1">{teacher.name}</h4>
                                <p className="text-sm text-[#5B7FE0] font-semibold mb-6">{teacher.specialization}</p>
                                <Button
                                    onClick={() => {
                                        setSelectedTeacherProfile(teacher)
                                        setTeacherModalOpen(true)
                                    }}
                                    variant="outline"
                                    className="w-full rounded-full border-slate-200 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                >
                                    {t('liveClassesNew.teachers.viewProfile')}
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section >

            {/* 6. PRICING SECTION */}
            < section className="py-24 bg-slate-50" >
                <div className="container-custom px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 mb-4">{t('liveClassesNew.pricing.title')}</h2>
                        <p className="text-slate-500 text-lg">Choose the perfect plan for your learning journey.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
                        {/* Basic Card */}
                        <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{t('liveClassesNew.pricing.basic.title')}</h3>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-black text-slate-900">{t('liveClassesNew.pricing.basic.price')}</span>
                                <span className="text-slate-500 font-medium">{t('liveClassesNew.pricing.basic.period')}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-grow">
                                {t('liveClassesNew.pricing.basic.features').split(',').map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600">
                                        <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                                        <span>{feature.trim()}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button
                                variant="outline"
                                onClick={() => router.push('/payment?package=basic')}
                                className="w-full rounded-full border-slate-300 h-12 text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-semibold"
                            >
                                {t('liveClassesNew.pricing.basic.cta')}
                            </Button>
                        </div>

                        {/* Pro Card (Most Popular) */}
                        <div className="bg-slate-900 rounded-[32px] p-8 border border-slate-800 shadow-2xl shadow-blue-900/20 flex flex-col relative transform md:-translate-y-4 z-10">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-emerald-400 text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-md">
                                {t('liveClassesNew.pricing.mostPopular')}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{t('liveClassesNew.pricing.pro.title')}</h3>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-black text-white">{t('liveClassesNew.pricing.pro.price')}</span>
                                <span className="text-slate-400 font-medium">{t('liveClassesNew.pricing.pro.period')}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-grow">
                                {t('liveClassesNew.pricing.pro.features').split(',').map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-300">
                                        <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                                        <span>{feature.trim()}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button
                                onClick={() => router.push('/payment?package=pro')}
                                className="w-full rounded-[16px] bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white h-14 text-[17px] font-bold shadow-[0_8px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_12px_25px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-0.5"
                            >
                                {t('liveClassesNew.pricing.pro.cta')}
                            </Button>
                        </div>

                        {/* Premium Card */}
                        <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{t('liveClassesNew.pricing.premium.title')}</h3>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-black text-slate-900">{t('liveClassesNew.pricing.premium.price')}</span>
                                <span className="text-slate-500 font-medium">{t('liveClassesNew.pricing.premium.period')}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-grow">
                                {t('liveClassesNew.pricing.premium.features').split(',').map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600">
                                        <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                                        <span>{feature.trim()}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button
                                variant="outline"
                                onClick={() => router.push('/payment?package=premium')}
                                className="w-full rounded-full border-slate-300 h-12 text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-semibold"
                            >
                                {t('liveClassesNew.pricing.premium.cta')}
                            </Button>
                        </div>
                    </div>
                </div>
            </section >

        </div >
    )
}
