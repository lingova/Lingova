"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import {
  Users,
  ArrowRight,
  Star,
  CheckCircle,
  Play,
  Mic,
  Video,
  Hand,
  MessageSquare,
  MoreVertical,
  PhoneOff,
  Globe,
  Calendar,
} from "lucide-react";

/**
 * Live Classes Section Component
 * Premium Design: Deep Blue Gradient, Glassmorphism, Video Mockup, and Trust Signals.
 */

export default function LiveClassesSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-10 lg:py-16 overflow-hidden">
      {/* 1. Background Upgrade: Deep Lingova Blue Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#1e3a8a] to-[#0d9488] z-0" />

      {/* Subtle Radial Light & Texture */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4 pointer-events-none mix-blend-screen" />

      {/* Faint Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] z-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container-custom relative z-10">



        {/* Centered Headline Section */}
        <div className="text-start mb-12 max-w-4xl">

          {/* Headline & Badge Layout */}
          <div className="flex flex-col md:flex-row items-center justify-start gap-4 mb-2">

            {/* Live Learning Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg shadow-red-500/10 hover:bg-white/10 transition-colors group cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-xs font-bold text-white tracking-widest uppercase group-hover:text-red-200 transition-colors">
                {t('liveClasses.badge') || "Live classes"}
              </span>
            </div>

            {/* Headline Enhancement */}
            <h2 className="font-display font-bold text-2xl lg:text-4xl leading-tight text-white">
              {t('liveClasses.headline.part1') || "Book your free trial"}
            </h2>
          </div>
          <p className="text-2xl lg:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300 animate-gradient-x relative inline-block lg:whitespace-nowrap font-semibold">
            {t('liveClasses.headline.part2') || "Real Teachers. Real Conversation. Real Progress."}
            {/* Subtle shimmer effect overlay */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-shimmer" />
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-start">

          {/* 2. Left Column: Text + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-start order-2 lg:order-1"
          >




            {/* Feature Cards (User Request) */}
            <div className="flex flex-col gap-4 mb-10">
              {/* Feature 1: Small Group Sessions */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#1e293b]/50 border border-white/5 hover:bg-[#1e293b]/80 transition-colors backdrop-blur-sm group/card">
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image
                    src="/images/online-study.png"
                    alt="Small Group Sessions"
                    fill
                    className="object-contain drop-shadow-lg"
                  />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base">{t('liveClasses.feature.smallGroups')}</h3>
                  <p className="text-blue-200/70 text-xs">{t('liveClasses.feature.smallGroups.desc')}</p>
                </div>
              </div>

              {/* Feature 2: Interactive Lessons */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#1e293b]/50 border border-white/5 hover:bg-[#1e293b]/80 transition-colors backdrop-blur-sm group/card">
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image
                    src="/images/speak.png"
                    alt="Interactive Lessons"
                    fill
                    className="object-contain drop-shadow-lg"
                  />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base">{t('liveClasses.feature.interactive')}</h3>
                  <p className="text-blue-200/70 text-xs">{t('liveClasses.feature.interactive.desc')}</p>
                </div>
              </div>

              {/* Feature 3: Flexible Scheduling */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#1e293b]/50 border border-white/5 hover:bg-[#1e293b]/80 transition-colors backdrop-blur-sm group/card">
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image
                    src="/images/schedule.png"
                    alt="Flexible Scheduling"
                    fill
                    className="object-contain drop-shadow-lg"
                  />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base">{t('liveClasses.feature.flexible')}</h3>
                  <p className="text-blue-200/70 text-xs">{t('liveClasses.feature.flexible.desc')}</p>
                </div>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap gap-6 mb-10 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs font-medium text-white">4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <Users className="w-4 h-4" />
                <span className="text-xs font-medium">10,000+ Learners</span>
              </div>
              <div className="flex items-center gap-2 text-teal-200">
                <CheckCircle className="w-4 h-4" />
                <span className="text-xs font-medium">Certified Native Teachers</span>
              </div>
            </div>


          </motion.div>

          {/* 3. Right Column: Video Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="relative order-1 lg:order-2"
          >
            {/* Main Video Container */}
            <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-blue-900/50 bg-[#0f172a] aspect-video group">
              {/* Outer Blue Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500" />

              {/* Video Content Layer */}
              <div className="absolute inset-0 z-10 bg-[#1e293b] flex flex-col">
                {/* Main Speaker View */}
                <div className="flex-1 relative overflow-hidden">
                  <Image
                    src="/images/live-classes-banner.png"
                    alt="Live Class Speaker"
                    fill
                    className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                  />
                  {/* Gradient Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* In-Call Nametag */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-white text-xs font-medium">Sarah Mitchell (Host)</span>
                    <Mic className="w-3 h-3 text-white/70 ml-1" />
                  </div>
                </div>


              </div>

              {/* UI Overlays (Glass Layout) */}

              {/* Top Bar */}
              <div className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-start pointer-events-none">
                <div className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-[4px] flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  LIVE
                </div>
                <div className="bg-black/40 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 flex items-center gap-2 shadow-lg">
                  <Users className="w-3 h-3 text-blue-300" />
                  12 students
                </div>
              </div>

              {/* Control Bar (Hover visible) */}
              <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                {[Mic, Video, Hand, MessageSquare, MoreVertical, PhoneOff].map((Icon, idx) => (
                  <div key={idx} className={`p-2.5 rounded-full backdrop-blur-lg border border-white/20 text-white shadow-lg cursor-pointer hover:scale-110 transition-transform ${idx === 5 ? 'bg-red-500/80 hover:bg-red-600 border-red-500' : 'bg-black/40 hover:bg-white/20'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                ))}
              </div>

            </div>

            {/* CTA Buttons - Moved under the image */}
            <div className="flex flex-col sm:flex-row gap-6 mt-10 justify-center lg:justify-start">
              <Link href="/signup">
                <Button
                  as="div"
                  className="rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-teal-400 hover:from-blue-500 hover:via-blue-400 hover:to-teal-300 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.7)] px-10 py-5 h-auto text-lg font-bold tracking-wide transition-all transform hover:-translate-y-1 w-full sm:w-auto justify-center group/btn relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    {/* {t('liveClasses.cta.primary') || "Find a Class"} */}
                    Get started now
                    <ArrowRight className="ml-2 w-6 h-6 group-hover/btn:translate-x-1 transition-transform rtl:rotate-180" />
                  </span>
                  {/* Shine effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
                </Button>
              </Link>
              <Link href="/placement-test">
                <Button
                  as="div"
                  variant="outline"
                  className="rounded-full border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40 backdrop-blur-md px-10 py-5 h-auto text-lg font-bold transition-all w-full sm:w-auto justify-center shadow-lg hover:shadow-white/10"
                >
                  {/* {t('liveClasses.cta.secondary') || "How it Works"} */}
                  Test My Level for free
                </Button>
              </Link>
            </div>



          </motion.div>

        </div>
      </div>
    </section>
  );
}
