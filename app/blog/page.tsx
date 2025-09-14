import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BlogSection from '@/components/BlogSection'
import { getBlogPosts } from '@/lib/cosmic'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Research Blog | Genomatics & Informatics Lab - Latest Insights',
  description: 'Latest developments in genomics research, bioinformatics innovations, and cutting-edge IT solutions from our expert team.',
}

export default async function BlogPage() {
  const blogPosts = await getBlogPosts()

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <BlogSection blogPosts={blogPosts} />
      </div>
      <Footer />
    </main>
  )
}