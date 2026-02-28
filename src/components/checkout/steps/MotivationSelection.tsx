'use client'

import React from 'react'
import { Button } from '@/components/ui/Button'
import { Heart, Plane, Brain, GraduationCap, Briefcase, Smile, MoreHorizontal } from 'lucide-react'

interface MotivationSelectionProps {
    onSelect: (motivation: string) => void
    onBack: () => void
}

const motivations = [
    { id: 'family', label: 'Connect with family / friends', icon: Heart },
    { id: 'trip', label: 'Upcoming trip', icon: Plane },
    { id: 'brain', label: 'Brain exercise', icon: Brain },
    { id: 'school', label: 'School', icon: GraduationCap },
    { id: 'career', label: 'Career', icon: Briefcase },
    { id: 'hobby', label: 'Just enjoy languages', icon: Smile },
    { id: 'other', label: 'Other', icon: MoreHorizontal },
]

export default function MotivationSelection({ onSelect, onBack }: MotivationSelectionProps) {
    return (
        <div className="p-6 md:p-8">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-2">Why are you learning this language?</h2>
                <p className="text-gray-500 text-sm">We'll personalize your learning experience based on your goal.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {motivations.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onSelect(item.id)}
                        className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 bg-white hover:border-primary-500 hover:bg-primary-50/30 hover:shadow-md transition-all duration-200 group text-left"
                    >
                        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-100 transition-colors">
                            <item.icon size={20} />
                        </div>
                        <span className="font-medium text-gray-700 group-hover:text-primary-900">{item.label}</span>
                    </button>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <Button variant="ghost" onClick={onBack} className="text-gray-400 hover:text-gray-600">
                    Back
                </Button>
            </div>
        </div>
    )
}
