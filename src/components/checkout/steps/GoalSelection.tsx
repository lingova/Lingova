'use client'

import React from 'react'
import { Button } from '@/components/ui/Button'
import { BarChart, Target, Zap } from 'lucide-react'

interface GoalSelectionProps {
    onSelect: (goal: string) => void
    onBack: () => void
}

const levels = [
    {
        id: 'beginner',
        label: 'Beginner',
        description: 'I am starting from scratch',
        icon: Zap,
        color: 'bg-green-100 text-green-600'
    },
    {
        id: 'intermediate',
        label: 'Intermediate',
        description: 'I can have basic conversations',
        icon: Target,
        color: 'bg-blue-100 text-blue-600'
    },
    {
        id: 'advanced',
        label: 'Advanced',
        description: 'I want to master nuances and fluency',
        icon: BarChart,
        color: 'bg-purple-100 text-purple-600'
    }
]

export default function GoalSelection({ onSelect, onBack }: GoalSelectionProps) {
    return (
        <div className="p-6 md:p-8">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-2">What is your current level?</h2>
                <p className="text-gray-500 text-sm">Help us match you with the right classes.</p>
            </div>

            <div className="grid gap-4 max-w-lg mx-auto">
                {levels.map((level) => (
                    <button
                        key={level.id}
                        onClick={() => onSelect(level.id)}
                        className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-100 bg-white hover:border-primary-500 hover:shadow-lg transition-all duration-300 group text-left hover:-translate-y-1"
                    >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${level.color}`}>
                            <level.icon size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary-700">{level.label}</h3>
                            <p className="text-gray-500 text-sm">{level.description}</p>
                        </div>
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
