'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, User, ChevronRight, Mail, Search } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { Button } from '@/components/ui/Button'

import { blogPosts } from '@/data/blogPosts'

export default function BlogSection() {
    const { t } = useLanguage()
    const [activeCategory, setActiveCategory] = useState('All')

    const categories = ['All', 'Grammar', 'Culture', 'Tips', 'Teachers', 'AI Learning']

    // Get featured post (the one with featured: true, or the first one)
    const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0]

    // Filter remaining posts
    const filteredPosts = activeCategory === 'All'
        ? blogPosts.filter(p => p.id !== featuredPost.id)
        : blogPosts.filter(post => post.category === activeCategory && post.id !== featuredPost.id)

    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Background Decorative Blobs */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="container-custom relative z-10">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-end mb-12 lg:mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">
                            {t('blog.badge') || 'Our Blog'}
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-display font-bold text-[#0F2548] mb-4">
                            {t('blog.title') || 'Latest from Lingova'}
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                            {t('blog.subtitle') || 'Practical grammar tips, cultural guides, and smart study hacks to accelerate your language journey.'}
                        </p>
                    </div>

                    {/* Newsletter CTA Review */}
                    <div className="hidden lg:block">
                        <Button variant="outline" className="rounded-full border-[#0F2548] text-[#0F2548] hover:bg-[#0F2548] hover:text-white transition-colors">
                            {t('blog.viewAll') || 'View All Articles'} <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>

                {/* Featured Article */}
                <Link href={`/blog/${featuredPost.id}`}>
                    <div className="mb-16 rounded-3xl overflow-hidden relative shadow-xl group cursor-pointer h-[400px] lg:h-[500px]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2548]/90 via-[#0F2548]/40 to-transparent z-10" />
                        <img
                            src={featuredPost.image}
                            alt="Featured"
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute bottom-0 left-0 p-8 lg:p-12 z-20 w-full lg:w-2/3">
                            <span className="bg-[#4F8BFF] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 inline-block">
                                {t('blog.featured') || 'Featured'}
                            </span>
                            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-[#4F8BFF] transition-colors">
                                {featuredPost.title}
                            </h3>
                            <p className="text-slate-200 text-lg mb-6 line-clamp-2">
                                {featuredPost.excerpt}
                            </p>
                            <div className="flex items-center gap-4 text-white/80 text-sm">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    <span>{featuredPost.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    <span>{featuredPost.readTime}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Filters */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                                    ? 'bg-[#0F2548] text-white shadow-lg shadow-blue-900/20'
                                    : 'bg-white text-slate-600 hover:bg-blue-50 border border-slate-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder={t('blog.search') || "Search articles..."}
                            className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:border-[#4F8BFF] focus:ring-1 focus:ring-[#4F8BFF] text-sm bg-white"
                        />
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Image */}
                            <Link href={`/blog/${post.id}`} className="block relative h-56 overflow-hidden">
                                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#0F2548] z-10">
                                    {post.category}
                                </span>
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </Link>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center gap-3 text-slate-400 text-xs mb-3">
                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                                    <span>•</span>
                                    <span>{post.date}</span>
                                </div>

                                <Link href={`/blog/${post.id}`}>
                                    <h3 className="text-xl font-bold text-[#0F2548] mb-3 line-clamp-2 leading-tight group-hover:text-[#4F8BFF] transition-colors">
                                        {post.title}
                                    </h3>
                                </Link>

                                <p className="text-slate-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                                    {post.excerpt}
                                </p>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[#0F2548] font-bold text-xs">
                                            {post.author.charAt(0)}
                                        </div>
                                        <span className="text-sm font-medium text-slate-700">{post.author}</span>
                                    </div>

                                    <Link href={`/blog/${post.id}`} className="text-[#4F8BFF] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                        {t('blog.readMore') || 'Read More'} <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter Section */}
                <div className="mt-20">
                    <div className="bg-[#0F2548] rounded-3xl p-8 lg:p-12 relative overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#4F8BFF]/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4F8BFF]/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
                            <div className="lg:w-1/2 text-center lg:text-left">
                                <div className="inline-flex items-center justify-center p-3 bg-[#1e3a6a] rounded-xl mb-6 text-[#4F8BFF]">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4">
                                    {t('blog.newsletter.title') || 'Join our learning community'}
                                </h3>
                                <p className="text-slate-300 text-lg leading-relaxed">
                                    {t('blog.newsletter.desc') || 'Get the latest language tips, free resources, and exclusive offers delivered straight to your inbox.'}
                                </p>
                            </div>

                            <div className="lg:w-5/12 w-full">
                                <form className="bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl flex flex-col sm:flex-row gap-2">
                                    <input
                                        type="email"
                                        placeholder={t('blog.newsletter.placeholder') || "Enter your email address"}
                                        className="bg-transparent text-white placeholder:text-slate-400 px-6 py-4 flex-grow focus:outline-none rounded-xl"
                                    />
                                    <Button className="bg-[#4F8BFF] hover:bg-[#3d75e0] text-white rounded-xl px-8 py-4 h-auto font-bold text-base shadow-lg shadow-blue-500/20 whitespace-nowrap">
                                        {t('blog.newsletter.button') || 'Subscribe'}
                                    </Button>
                                </form>
                                <p className="text-slate-400 text-xs mt-4 text-center lg:text-left">
                                    {t('blog.newsletter.disclaimer') || 'No spam, unsubscribe anytime.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
