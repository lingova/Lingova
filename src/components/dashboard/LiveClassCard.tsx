"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import { Users, Clock, Video, Calendar } from "lucide-react";
import Image from "next/image";
import { clsx } from "clsx";

export interface LiveClass {
    id: string;
    title: string;
    topic: string;
    level: string;
    instructor: {
        name: string;
        avatar: string;
    };
    startTime: string; // ISO string
    duration: number; // minutes
    seatsTotal: number;
    seatsTaken: number;
    status: 'upcoming' | 'live' | 'full' | 'completed';
    userBooked?: boolean;
}

interface LiveClassCardProps {
    session: LiveClass;
    onBook?: (id: string) => void;
    onJoin?: (id: string) => void;
}

export default function LiveClassCard({ session, onBook, onJoin }: LiveClassCardProps) {
    const { t } = useLanguage();

    // Calculate if spots are low
    const seatsLeft = session.seatsTotal - session.seatsTaken;
    const isLowSeats = seatsLeft <= 3 && seatsLeft > 0;

    // Date formatting
    const dateObj = new Date(session.startTime);
    const timeString = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center group">

            {/* Time Column */}
            <div className="flex flex-col items-center justify-center min-w-[80px] text-center">
                <span className={clsx(
                    "text-xs font-bold uppercase tracking-wider mb-1",
                    session.status === 'live' ? "text-red-500 animate-pulse" : "text-gray-400"
                )}>
                    {session.status === 'live' ? 'Live Now' : 'Starts at'}
                </span>
                <span className="text-xl font-bold text-primary-900">{timeString}</span>
                <span className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" /> {session.duration}m
                </span>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-16 bg-gray-100" />

            {/* Info Column */}
            <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md bg-primary-50 text-primary-700 text-xs font-bold uppercase border border-primary-100">
                        {session.level}
                    </span>
                    {session.userBooked && (
                        <span className="px-2 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-bold uppercase border border-green-100 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Booked
                        </span>
                    )}
                </div>

                <h3 className="font-display font-bold text-lg text-primary-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {session.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{session.topic}</p>

                <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-2">
                        <div className="relative w-6 h-6 rounded-full overflow-hidden bg-gray-100">
                            {session.instructor.avatar ? (
                                <Image src={session.instructor.avatar} alt={session.instructor.name} fill className="object-cover" />
                            ) : (
                                <div className="w-full h-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                                    {session.instructor.name[0]}
                                </div>
                            )}
                        </div>
                        <span className="text-gray-600 font-medium">{session.instructor.name}</span>
                    </div>

                    <div className={clsx("flex items-center gap-1", isLowSeats ? "text-orange-500 font-bold" : "text-gray-400")}>
                        <Users className="w-3 h-3" />
                        <span>{seatsLeft} spots left</span>
                    </div>
                </div>
            </div>

            {/* Action Column */}
            <div className="w-full md:w-auto flex-shrink-0">
                {session.status === 'live' || session.userBooked ? (
                    <Button
                        fullWidth
                        variant={session.status === 'live' ? "primary" : "outline"}
                        className={session.status === 'live' ? "shadow-lg shadow-primary-600/20" : ""}
                        onClick={() => onJoin?.(session.id)}
                        disabled={session.status !== 'live' && !session.userBooked} // Can join if live or if booked (assuming booked means access link is ready)
                        leftIcon={<Video className="w-4 h-4" />}
                    >
                        {session.status === 'live' ? 'Join Class' : 'Booked'}
                    </Button>
                ) : session.status === 'full' ? (
                    <Button fullWidth variant="secondary" disabled>
                        Class Full
                    </Button>
                ) : (
                    <Button
                        fullWidth
                        variant="primary"
                        onClick={() => onBook?.(session.id)}
                    >
                        Book Class
                    </Button>
                )}
            </div>
        </div>
    );
}
