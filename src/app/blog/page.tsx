import React from 'react'
import BlogSection from '@/components/home/BlogSection'

export default function BlogPage() {
    return (
        <main>
            <div className="pt-20"> {/* Add padding for fixed navbar */}
                <BlogSection />
            </div>
        </main>
    )
}
