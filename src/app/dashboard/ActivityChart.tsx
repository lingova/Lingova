'use client'

import React from 'react'
import Card from '@/components/ui/Card'
import { BarChart3 } from 'lucide-react'

interface ActivityChartProps {
    data: number[]
    max: number
}

export default function ActivityChart({ data, max }: ActivityChartProps) {
    return (
        <Card>
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-primary-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-accent" />
                    Learning Activity
                </h3>
                <select className="bg-gray-50 border-none text-xs font-bold text-gray-500 rounded-lg py-1">
                    <option>This Week</option>
                    <option>Last Week</option>
                </select>
            </div>

            <div className="h-48 flex items-end justify-between gap-2">
                {data.map((value, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                        <div className="relative w-full flex justify-center">
                            <div
                                className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 group-hover:bg-accent/80 ${i === 6 ? 'bg-accent' : 'bg-primary-100'}`}
                                style={{ height: `${(value / max) * 160}px` }}
                            />
                            {/* Hover Tooltip */}
                            <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-primary-900 text-white text-xs py-1 px-2 rounded mb-2">
                                {value}m
                            </div>
                        </div>
                        <span className="text-xs text-gray-400 font-medium">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                        </span>
                    </div>
                ))}
            </div>
        </Card>
    )
}
