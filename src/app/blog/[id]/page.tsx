import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react'
import { blogPosts } from '@/data/blogPosts'
import { Button } from '@/components/ui/Button'

interface PageProps {
    params: Promise<{ id: string }>
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        id: post.id,
    }))
}

export default async function BlogPostPage({ params }: PageProps) {
    const { id } = await params
    const post = blogPosts.find((p) => p.id === id)

    if (!post) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 pt-20">
                <h1 className="text-2xl font-bold text-slate-800 mb-4">Post not found</h1>
                <Link href="/blog">
                    <Button variant="primary">Return to Blog</Button>
                </Link>
            </div>
        )
    }

    return (
        <article className="min-h-screen bg-white pt-24 pb-20">
            {/* Hero Header */}
            <div className="container-custom max-w-4xl mx-auto px-4">
                <Link href="/blog" className="mb-8 inline-block">
                    <Button variant="ghost" className="pl-0 hover:pl-2 transition-all text-slate-500 hover:text-[#0F2548] hover:bg-transparent">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
                    </Button>
                </Link>

                <div className="flex flex-wrap gap-4 items-center mb-6 text-sm text-slate-500">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold text-xs uppercase tracking-wide">
                        {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {post.readTime}
                    </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-display font-bold text-[#0F2548] leading-tight mb-8">
                    {post.title}
                </h1>

                <div className="flex items-center gap-3 mb-10 border-b border-slate-100 pb-8">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-[#0F2548] font-bold">
                        {post.author.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold text-slate-700">{post.author}</p>
                        <p className="text-xs text-slate-500">Language Expert</p>
                    </div>
                </div>
            </div>

            {/* Main Image */}
            <div className="w-full h-[400px] md:h-[500px] relative mb-12 bg-slate-100">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Content */}
            <div className="container-custom max-w-3xl mx-auto px-4">
                <div
                    className="prose prose-lg prose-slate prose-headings:font-display prose-headings:font-bold prose-headings:text-[#0F2548] prose-a:text-blue-600 hover:prose-a:text-blue-700 prose-img:rounded-xl max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content || '' }}
                />
            </div>

            {/* Bottom Navigation */}
            <div className="container-custom max-w-3xl mx-auto px-4 mt-16 pt-8 border-t border-slate-200">
                <Link href="/blog">
                    <Button variant="outline" className="rounded-full">
                        <ArrowLeft className="w-4 h-4 mr-2" /> View all articles
                    </Button>
                </Link>
            </div>
        </article>
    )
}
