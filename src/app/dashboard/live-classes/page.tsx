"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import LiveClassSchedule from "@/components/dashboard/LiveClassSchedule";
import LiveClassCard, { LiveClass } from "@/components/dashboard/LiveClassCard";
import { Filter } from "lucide-react";

export default function LiveClassesPage() {
    const { t } = useLanguage();
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Mock Data Generator
    const generateMockClasses = (date: Date): LiveClass[] => {
        const baseDate = new Date(date);
        return [
            {
                id: 'lc1',
                title: "Business Negotiation Tactics",
                topic: "Business English",
                level: "B2 Upper Intermediate",
                instructor: { name: "Sarah Mitchell", avatar: "" },
                startTime: new Date(baseDate.setHours(10, 0)).toISOString(),
                duration: 60,
                seatsTotal: 10,
                seatsTaken: 8,
                status: 'upcoming',
                userBooked: false
            },
            {
                id: 'lc2',
                title: "Conversation Club: Travel",
                topic: "Speaking Practice",
                level: "A2 Elementary",
                instructor: { name: "Jean-Paul Sartre", avatar: "" },
                startTime: new Date(baseDate.setHours(14, 30)).toISOString(),
                duration: 45,
                seatsTotal: 6,
                seatsTaken: 2,
                status: 'upcoming',
                userBooked: true
            },
            {
                id: 'lc3',
                title: "Advanced Grammar Workshop",
                topic: "Grammar & Writing",
                level: "C1 Advanced",
                instructor: { name: "Emma Watson", avatar: "" },
                startTime: new Date(baseDate.setHours(18, 0)).toISOString(),
                duration: 90,
                seatsTotal: 15,
                seatsTaken: 15,
                status: 'full',
                userBooked: false
            }
        ];
    };

    const classes = generateMockClasses(selectedDate);

    return (
        <div className="container-fluid pb-12 max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-primary-900 mb-2">
                        {t('nav.liveClasses') || 'Live Classes'}
                    </h1>
                    <p className="text-gray-500">Join real-time sessions with expert instructors.</p>
                </div>

                {/* Filter Button (Mock) */}
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    <Filter className="w-4 h-4" />
                    Filters
                </button>
            </div>

            {/* Schedule Calendar */}
            <LiveClassSchedule selectedDate={selectedDate} onDateSelect={setSelectedDate} />

            {/* Classes List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between mb-2 px-2">
                    <h2 className="font-bold text-gray-900">
                        Available Classes ({classes.length})
                    </h2>
                    <span className="text-sm text-gray-500">
                        {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </span>
                </div>

                {classes.length > 0 ? (
                    classes.map((session) => (
                        <LiveClassCard
                            key={session.id}
                            session={session}
                            onBook={(id) => console.log('Book', id)}
                            onJoin={(id) => console.log('Join', id)}
                        />
                    ))
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                        <p className="text-gray-500">No classes scheduled for this day.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
