"use client";

import { useLanguage } from "@/context/LanguageContext";

interface SkillProgressProps {
    skills: {
        reading: number; // 0-100
        writing: number;
        listening: number;
        speaking: number;
    };
}

export default function SkillProgress({ skills }: SkillProgressProps) {
    const { t } = useLanguage();

    const skillItems = [
        { label: t('skills.reading') || 'Reading', value: skills.reading, color: 'bg-blue-500', icon: '📖' },
        { label: t('skills.listening') || 'Listening', value: skills.listening, color: 'bg-purple-500', icon: '🎧' },
        { label: t('skills.speaking') || 'Speaking', value: skills.speaking, color: 'bg-green-500', icon: '🗣️' },
        { label: t('skills.writing') || 'Writing', value: skills.writing, color: 'bg-orange-500', icon: '✍️' },
    ];

    return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-display font-bold text-lg text-primary-900 mb-6">
                {t('dashboard.skillBreakdown') || 'Skill Breakdown'}
            </h3>

            <div className="space-y-6">
                {skillItems.map((skill) => (
                    <div key={skill.label}>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                <span className="text-lg">{skill.icon}</span> {skill.label}
                            </span>
                            <span className="text-sm font-bold text-primary-600">{skill.value}%</span>
                        </div>
                        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                                style={{ width: `${skill.value}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">
                            <span>A1</span>
                            <span>A2</span>
                            <span>B1</span>
                            <span>B2</span>
                            <span>C1</span>
                            <span>C2</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
