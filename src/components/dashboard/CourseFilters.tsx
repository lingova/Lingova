"use client";

import { useLanguage } from "@/context/LanguageContext";
import { clsx } from "clsx";

interface CourseFiltersProps {
    currentFilter: string;
    onFilterChange: (filter: string) => void;
}

export default function CourseFilters({ currentFilter, onFilterChange }: CourseFiltersProps) {
    const { t } = useLanguage();

    const filters = [
        { id: 'all', label: t('dashboard.allCourses') || 'All Courses' },
        { id: 'in-progress', label: t('dashboard.inProgress') || 'In Progress' },
        { id: 'completed', label: t('dashboard.completed') || 'Completed' },
    ];

    return (
        <div className="flex gap-2">
            {filters.map((filter) => (
                <button
                    key={filter.id}
                    onClick={() => onFilterChange(filter.id)}
                    className={clsx(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                        currentFilter === filter.id
                            ? "bg-primary-900 text-white shadow-md shadow-primary-900/20"
                            : "bg-white text-gray-500 hover:bg-gray-50 hover:text-primary-600 border border-gray-100"
                    )}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}
