import os

file_path = "src/app/live-classes/LiveClassesContent.tsx"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

broken_section = """const features = [
    <div className="absolute inset-0 bg-gradient-to-b from-[#1C386C] via-[#162C58] to-[#112348] z-0" />"""

fixed_section = """const features = [
    { icon: MessageCircle, title: 'Real-time interaction', desc: 'Engage continuously in active conversation.' },
    { icon: Target, title: 'Structured curriculum', desc: 'Follow a proven path to language mastery.' },
    { icon: CheckCircle2, title: 'Personalized feedback', desc: 'Get corrected instantly to fix bad habits.' },
    { icon: Users, title: 'Limited seats per class', desc: 'Secure your spot for maximum talk-time.' },
]

export default function LiveClassesContent() {
    const [selectedDate, setSelectedDate] = useState('24')

    return (
        <div className="min-h-screen bg-[#FBFBFC] flex flex-col font-sans">
            {/* 1. Hero Section */}
            <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden bg-[#162C58] text-white flex flex-col items-center justify-center">
                {/* Advanced Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1C386C] via-[#162C58] to-[#112348] z-0" />"""

content = content.replace(broken_section, fixed_section)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fix applied.")
