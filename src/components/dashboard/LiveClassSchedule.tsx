"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx } from "clsx";

interface LiveClassScheduleProps {
    selectedDate: Date;
    onDateSelect: (date: Date) => void;
}

export default function LiveClassSchedule({ selectedDate, onDateSelect }: LiveClassScheduleProps) {
    const { t } = useLanguage();

    // Generate dates for current week view (centered around selected or strictly next 7 days)
    // For simplicity, let's show next 7 days starting from today
    const generateDates = () => {
        const dates = [];
        const today = new Date();
        // Reset time to midnight for comparison
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 7; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() + i);
            dates.push(d);
        }
        return dates;
    };

    const dates = generateDates();

    const isSameDay = (d1: Date, d2: Date) => {
        return d1.getDate() === d2.getDate() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getFullYear() === d2.getFullYear();
    };

    return (
        <div className="bg-white rounded-2xl p-4 md:p-6 border border-gray-100 shadow-sm mb-8">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-primary-900">{t('dashboard.schedule') || 'Schedule'}</h3>
                <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400 hover:text-primary-600 transition-colors">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400 hover:text-primary-600 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-2 md:gap-4 text-center">
                {dates.map((date, index) => {
                    const isSelected = isSameDay(date, selectedDate);
                    const isToday = isSameDay(date, new Date());

                    return (
                        <button
                            key={index}
                            onClick={() => onDateSelect(date)}
                            className={clsx(
                                "flex flex-col items-center justify-center py-3 rounded-xl transition-all duration-200 group",
                                isSelected
                                    ? "bg-primary-600 text-white shadow-lg shadow-primary-600/30 scale-105"
                                    : "hover:bg-gray-50 text-gray-500 hover:text-primary-600"
                            )}
                        >
                            <span className={clsx(
                                "text-xs font-bold uppercase mb-1",
                                isSelected ? "text-primary-200" : (isToday ? "text-primary-600" : "text-gray-400")
                            )}>
                                {date.toLocaleDateString('en-US', { weekday: 'short' })}
                            </span>
                            <span className={clsx(
                                "text-lg md:text-xl font-bold rounded-full w-8 h-8 flex items-center justify-center",
                                isToday && !isSelected ? "bg-primary-50 text-primary-700" : ""
                            )}>
                                {date.getDate()}
                            </span>
                            {isToday && (
                                <span className={clsx("w-1 h-1 rounded-full mt-1", isSelected ? "bg-white" : "bg-primary-500")} />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
