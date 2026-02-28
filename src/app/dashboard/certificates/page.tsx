"use client";

import { useLanguage } from "@/context/LanguageContext";
import CertificateCard from "@/components/dashboard/CertificateCard";
import SkillProgress from "@/components/dashboard/SkillProgress";
import { Award, TrendingUp } from "lucide-react";

export default function CertificatesPage() {
    const { t } = useLanguage();

    // Mock Data
    const skills = {
        reading: 75,
        listening: 85,
        speaking: 60,
        writing: 70
    };

    const certificates = [
        {
            id: 'cert1',
            title: "English A2: Elementary",
            date: "Jan 15, 2026",
            grade: "92%"
        },
        {
            id: 'cert2',
            title: "English A1: Beginner",
            date: "Nov 20, 2025",
            grade: "98%"
        },
        {
            id: 'cert3',
            title: "Travel English Specialist",
            date: "Dec 05, 2025",
            grade: "Pass"
        }
    ];

    return (
        <div className="container-fluid pb-12 max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="font-display font-bold text-3xl text-primary-900 mb-2">
                    {t('nav.progress') || 'Progress & Certificates'}
                </h1>
                <p className="text-gray-500">Track your skills and view your earned credentials.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">
                {/* Left Column: Skills & Stats */}
                <div className="lg:col-span-5 space-y-8">
                    <SkillProgress skills={skills} />

                    {/* General Stats Card */}
                    <div className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-2xl p-6 text-white shadow-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <TrendingUp className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="font-bold text-lg">Overall Proficiency</h3>
                        </div>

                        <div className="text-4xl font-display font-bold mb-1">B1</div>
                        <p className="text-primary-200 text-sm mb-6">Intermediate</p>

                        <p className="text-sm text-primary-100 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
                            You are making great progress! You can understand the main points of clear standard input on familiar matters regularly encountered in work, school, leisure, etc.
                        </p>
                    </div>
                </div>

                {/* Right Column: Certificates */}
                <div className="lg:col-span-7">
                    <div className="flex items-center gap-2 mb-6">
                        <Award className="w-5 h-5 text-yellow-500" />
                        <h2 className="font-bold text-xl text-primary-900">Earned Certificates</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {certificates.map(cert => (
                            <CertificateCard key={cert.id} certificate={cert} />
                        ))}

                        {/* Placeholder for Next Certificate */}
                        <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[200px] opacity-70 hover:opacity-100 hover:border-primary-200 hover:bg-gray-50 transition-all cursor-default">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
                                <Award className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">B1 Intermediate</h3>
                            <p className="text-xs text-gray-500 mb-3">In Progress - 65% Complete</p>
                            <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gray-300 w-[65%]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
