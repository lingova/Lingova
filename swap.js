const fs = require('fs');
const file = 'src/app/live-classes/LiveClassesContent.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Imports
content = content.replace(
    "import React from 'react'",
    "import React, { useState } from 'react'\nimport Link from 'next/link'"
);

// 2. State
content = content.replace(
    "export default function LiveClassesContent() {\n",
    "export default function LiveClassesContent() {\n    const [selectedDate, setSelectedDate] = useState('24')\n"
);

// 3. Hero CTAs
content = content.replace(
    `<Button className="group relative overflow-hidden w-full sm:w-auto h-14 px-8 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold text-[15px] tracking-wide transition-all duration-300 hover:shadow-[0_0_40px_rgba(52,211,153,0.3)] hover:-translate-y-px border border-white/10 hover:border-white/30 text-lg">
                                    <span className="relative z-10 flex items-center gap-2">
                                        Join Live Classes
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </span>
                                </Button>`,
    `<Link href="/checkout" className="w-full sm:w-auto block">
                                    <Button className="group relative overflow-hidden w-full sm:w-auto h-14 px-8 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold text-[15px] tracking-wide transition-all duration-300 hover:shadow-[0_0_40px_rgba(52,211,153,0.3)] hover:-translate-y-px border border-white/10 hover:border-white/30 text-lg">
                                        <span className="relative z-10 flex items-center gap-2">
                                            Join Live Classes
                                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </span>
                                    </Button>
                                </Link>`
);

content = content.replace(
    `<Button variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-full border border-white/15 text-white/90 hover:bg-white/5 hover:border-white/30 hover:text-white font-medium text-lg tracking-wide backdrop-blur-sm transition-all bg-transparent">
                                    View Curriculum
                                </Button>`,
    `<Link href="/courses" className="w-full sm:w-auto block">
                                    <Button variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-full border border-white/15 text-white/90 hover:bg-white/5 hover:border-white/30 hover:text-white font-medium text-lg tracking-wide backdrop-blur-sm transition-all bg-transparent">
                                        View Curriculum
                                    </Button>
                                </Link>`
);

// 4. Apply Filters
content = content.replace(
    `<button className="w-full mt-2 bg-accent hover:bg-accent-dark text-white font-semibold py-3.5 px-4 rounded-full transition-colors duration-200">
                                        Apply Filters
                                    </button>`,
    `<button type="button" onClick={(e) => { e.preventDefault(); alert('Filters applied (Demo Mode)'); }} className="w-full mt-2 bg-accent hover:bg-accent-dark text-white font-semibold py-3.5 px-4 rounded-full transition-colors duration-200">
                                        Apply Filters
                                    </button>`
);

// 5. Booking buttons 
content = content.replace(
    /<button className="w-full md:w-auto bg-\[\#5479E1\] hover:bg-\[\#4365C5\] text-white font-semibold py-2\.5 px-6 rounded-full transition-colors text-sm">\s*Book Class\s*<\/button>/g,
    `<Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                            <button className="w-full h-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">
                                                Book Class
                                            </button>
                                        </Link>`
);

// 6. Dates list
const oldDates = `{[
                                    { day: 'MON', date: '23', active: true },
                                    { day: 'TUE', date: '24', active: false },
                                    { day: 'WED', date: '25', active: false },
                                    { day: 'THU', date: '26', active: false },
                                    { day: 'FRI', date: '27', active: false },
                                    { day: 'SAT', date: '28', active: false },
                                    { day: 'SUN', date: '1', active: false },
                                ].map((d, i) => (
                                    <button
                                        key={i}
                                        className={\`flex flex-col items-center justify-center min-w-[70px] h-[90px] rounded-[18px] border transition-all \${d.active
                                            ? 'bg-[#1A233A] text-white border-transparent shadow-[0_10px_20px_rgb(26,35,58,0.2)]'
                                            : 'bg-white text-gray-400 border-gray-100/80 hover:border-gray-300'
                                            }\`}
                                    >
                                        <span className={\`text-[11px] font-bold \${d.active ? 'text-gray-300' : 'text-gray-400'}\`}>{d.day}</span>
                                        <span className={\`text-2xl font-bold mt-1 \${d.active ? 'text-white' : 'text-gray-600'}\`}>{d.date}</span>
                                    </button>
                                ))}`;

const newDates = `{[
                                    { day: 'MON', date: '23' },
                                    { day: 'TUE', date: '24' },
                                    { day: 'WED', date: '25' },
                                    { day: 'THU', date: '26' },
                                    { day: 'FRI', date: '27' },
                                    { day: 'SAT', date: '28' },
                                    { day: 'SUN', date: '1' },
                                ].map((d, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedDate(d.date)}
                                        className={\`flex flex-col items-center justify-center min-w-[70px] h-[90px] rounded-[18px] border transition-all \${selectedDate === d.date
                                            ? 'bg-[#1A233A] text-white border-transparent shadow-[0_10px_20px_rgb(26,35,58,0.2)]'
                                            : 'bg-white text-gray-400 border-gray-100/80 hover:border-gray-300'
                                            }\`}
                                    >
                                        <span className={\`text-[11px] font-bold \${selectedDate === d.date ? 'text-gray-300' : 'text-gray-400'}\`}>{d.day}</span>
                                        <span className={\`text-2xl font-bold mt-1 \${selectedDate === d.date ? 'text-white' : 'text-gray-600'}\`}>{d.date}</span>
                                    </button>
                                ))}`;

content = content.replace(oldDates, newDates);

// 7. Session lists wrapper
// Instead of replacing the whole block, just inject \{selectedDate === '23' && (...)\} 
// The problem is finding the start and end of <div className="space-y-4">
// I'll grab the substring for classes and replace it
const classListMarker = '{/* Classes List */}\\s*<div className="space-y-4">';
const endMarkerMatch = /<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

let startIndex = content.search(/\{\/\* Classes List \*\/\}/);
let endIndex = content.search(endMarkerMatch);
let classListPortion = content.substring(startIndex, endIndex);

let newClassListPortion = `
                            {/* Classes List */}
                            {selectedDate === '23' && (
                                <div className="space-y-4">
                                    {/* Card 1 */}
                                    <div className="bg-white rounded-[24px] p-6 border border-gray-100 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                                        <div className="w-full md:w-24 text-center border-r-0 md:border-r border-gray-100 pr-0 md:pr-6">
                                            <div className="text-xl font-bold text-gray-900">18:00</div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">60 min</div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                                                <h4 className="font-bold text-lg text-[#1A233A]">English Conversation Club</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-yellow-50 text-yellow-600 border border-yellow-200">Intermediate</span>
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                with <span className="font-medium text-[#5479E1]">Hafsa Zidani</span> <span className="mx-1">•</span> English
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-red-500">
                                                <Users className="w-4 h-4" />
                                                2 spots left
                                            </div>
                                            <Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                                <button className="w-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">Book Class</button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Card 2 */}
                                    <div className="bg-white rounded-[24px] p-6 border border-gray-100 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                                        <div className="w-full md:w-24 text-center border-r-0 md:border-r border-gray-100 pr-0 md:pr-6">
                                            <div className="text-xl font-bold text-gray-900">19:30</div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">60 min</div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                                                <h4 className="font-bold text-lg text-[#1A233A]">French Essentials</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-green-50 text-green-600 border border-green-200">Beginner</span>
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                with <span className="font-medium text-[#5479E1]">Moncef Soufiani</span> <span className="mx-1">•</span> French
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-500">
                                                <Users className="w-4 h-4" />
                                                4 spots left
                                            </div>
                                            <Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                                <button className="w-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">Book Class</button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Card 3 */}
                                    <div className="bg-white rounded-[24px] p-6 border border-gray-100 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                                        <div className="w-full md:w-24 text-center border-r-0 md:border-r border-gray-100 pr-0 md:pr-6">
                                            <div className="text-xl font-bold text-gray-900">20:00</div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">45 min</div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                                                <h4 className="font-bold text-lg text-[#1A233A]">Arabic for Travel</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-green-50 text-green-600 border border-green-200">Beginner</span>
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                with <span className="font-medium text-[#5479E1]">Lamyae Mhaydra</span> <span className="mx-1">•</span> Arabic
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-red-500">
                                                <Users className="w-4 h-4" />
                                                1 spots left
                                            </div>
                                            <Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                                <button className="w-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">Book Class</button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {selectedDate === '24' && (
                                <div className="space-y-4">
                                    {/* Tuesday Card 1 */}
                                    <div className="bg-white rounded-[24px] p-6 border border-gray-100 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                                        <div className="w-full md:w-24 text-center border-r-0 md:border-r border-gray-100 pr-0 md:pr-6">
                                            <div className="text-xl font-bold text-gray-900">17:00</div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">45 min</div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                                                <h4 className="font-bold text-lg text-[#1A233A]">Arabic for Travel</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-green-50 text-green-600 border border-green-200">Beginner</span>
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                with <span className="font-medium text-[#5479E1]">Teacher Lamyae</span> <span className="mx-1">•</span> Arabic
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-500">
                                                <Users className="w-4 h-4" />
                                                5 spots left
                                            </div>
                                            <Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                                <button className="w-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">Book Class</button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Tuesday Card 2 */}
                                    <div className="bg-white rounded-[24px] p-6 border border-gray-100 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                                        <div className="w-full md:w-24 text-center border-r-0 md:border-r border-gray-100 pr-0 md:pr-6">
                                            <div className="text-xl font-bold text-gray-900">18:30</div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">60 min</div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                                                <h4 className="font-bold text-lg text-[#1A233A]">Business English</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 border border-blue-200">Advanced</span>
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                with <span className="font-medium text-[#5479E1]">Teacher Hafsa</span> <span className="mx-1">•</span> English
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-red-500">
                                                <Users className="w-4 h-4" />
                                                1 spot left
                                            </div>
                                            <Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                                <button className="w-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">Book Class</button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Tuesday Card 3 */}
                                    <div className="bg-white rounded-[24px] p-6 border border-gray-100 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                                        <div className="w-full md:w-24 text-center border-r-0 md:border-r border-gray-100 pr-0 md:pr-6">
                                            <div className="text-xl font-bold text-gray-900">20:00</div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">60 min</div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                                                <h4 className="font-bold text-lg text-[#1A233A]">Conversational French</h4>
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-yellow-50 text-yellow-600 border border-yellow-200">Intermediate</span>
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                with <span className="font-medium text-[#5479E1]">Teacher Moncef</span> <span className="mx-1">•</span> French
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-500">
                                                <Users className="w-4 h-4" />
                                                3 spots left
                                            </div>
                                            <Link href="/checkout" className="w-full md:w-auto block md:inline-block">
                                                <button className="w-full bg-[#5479E1] hover:bg-[#4365C5] text-white font-semibold py-2.5 px-6 rounded-full transition-colors text-sm">Book Class</button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {selectedDate !== '23' && selectedDate !== '24' && (
                                <div className="bg-white rounded-[24px] p-12 border border-gray-100 flex flex-col items-center justify-center text-center shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
                                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-blue-400/50">
                                        <Calendar className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">No classes scheduled</h4>
                                    <p className="text-gray-500 text-sm max-w-[250px]">There are no live classes available for this date. Please select another day.</p>
                                </div>
                            )}
`;

content = content.replace(classListPortion, newClassListPortion);

fs.writeFileSync(file, content, 'utf8');
console.log('Update complete!');
