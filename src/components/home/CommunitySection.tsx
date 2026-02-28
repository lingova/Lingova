'use client'

import React from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react'

export default function CommunitySection() {
    const { t } = useLanguage()

    return (
        <section className="bg-transparent py-20 overflow-hidden relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container-custom relative z-10">
                <div className="flex flex-col items-center">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-xs relative"
                    >
                        {/* Banner Image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-primary-800/50">
                            <Image
                                src="/images/community-banner.png"
                                alt="Join the Lingova Community"
                                width={1200}
                                height={600}
                                className="w-full h-auto"
                            />

                            {/* Overlay for interaction (optional, currently just visual) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/20 to-transparent pointer-events-none" />
                        </div>

                        {/* Social Links (Floating below or overlaid) */}
                        <div className="mt-8 flex justify-center gap-6">
                            <SocialLink href="#" icon={<Instagram />} label="Instagram" delay={0.1} />
                            <SocialLink href="#" icon={<Twitter />} label="Twitter" delay={0.2} />
                            <SocialLink href="#" icon={<Linkedin />} label="LinkedIn" delay={0.3} />
                            <SocialLink href="#" icon={<Facebook />} label="Facebook" delay={0.4} />
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    )
}

function SocialLink({ href, icon, label, delay }: { href: string, icon: React.ReactNode, label: string, delay: number }) {
    return (
        <motion.a
            href={href}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-12 h-12 bg-primary-800/50 border border-primary-700 rounded-full flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-colors duration-300 backdrop-blur-sm"
            aria-label={label}
        >
            <div className="w-5 h-5">{icon}</div>
        </motion.a>
    )
}
