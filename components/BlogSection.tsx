'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BlogPost } from '@/types'

interface BlogSectionProps {
  blogPosts: BlogPost[]
}

export default function BlogSection({ blogPosts }: BlogSectionProps) {
  // Default blog data if no posts from CMS
  const defaultBlogPosts = [
    {
      title: 'Advances in AI-Powered Genomics: Transforming Healthcare',
      slug: 'ai-powered-genomics-healthcare',
      metadata: {
        excerpt: 'Explore how artificial intelligence is revolutionizing genomics research and personalized medicine approaches.',
        published_date: '2024-01-15T00:00:00Z',
        category: 'genomics',
        tags: ['AI', 'Genomics', 'Healthcare', 'Machine Learning'],
        read_time: 8,
        author: { title: 'Dr. Athar Hussain' },
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Multi-Omics Integration: Unlocking Biological Complexity',
      slug: 'multi-omics-integration',
      metadata: {
        excerpt: 'Learn about the integration of genomics, transcriptomics, and proteomics data for comprehensive biological insights.',
        published_date: '2024-01-10T00:00:00Z',
        category: 'bioinformatics',
        tags: ['Multi-Omics', 'Systems Biology', 'Data Integration'],
        read_time: 12,
        author: { title: 'Dr. Sibtain Haider' },
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Cloud Computing for Bioinformatics: Scalable Solutions',
      slug: 'cloud-computing-bioinformatics',
      metadata: {
        excerpt: 'Discover how cloud infrastructure is enabling large-scale bioinformatics analysis and collaborative research.',
        published_date: '2024-01-05T00:00:00Z',
        category: 'it-solutions',
        tags: ['Cloud Computing', 'Bioinformatics', 'Scalability'],
        read_time: 10,
        author: { title: 'Aquib Nazar' },
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop&auto=format' }
      }
    }
  ] as BlogPost[]

  const displayPosts = blogPosts.length > 0 ? blogPosts : defaultBlogPosts

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'genomics':
        return 'from-blue-500 to-indigo-600'
      case 'bioinformatics':
        return 'from-purple-500 to-pink-600'
      case 'it-solutions':
        return 'from-green-500 to-teal-600'
      case 'research':
        return 'from-orange-500 to-red-600'
      default:
        return 'from-gray-500 to-gray-700'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">Research & Insights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest developments in genomics research, bioinformatics innovations, 
            and cutting-edge IT solutions from our expert team.
          </p>
        </motion.div>

        {/* Featured Post */}
        {displayPosts.length > 0 && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-primary-50 to-blue-100 rounded-2xl p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Featured Post Content */}
                <div>
                  <div className="flex items-center mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getCategoryColor(displayPosts[0].metadata?.category || 'research')}`}>
                      Featured Article
                    </span>
                    <span className="ml-3 text-sm text-gray-600">
                      {displayPosts[0].metadata?.read_time || 5} min read
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {displayPosts[0].title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {displayPosts[0].metadata?.excerpt || 'Discover the latest insights and research findings from our expert team.'}
                  </p>
                  
                  <div className="flex items-center mb-6">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {displayPosts[0].metadata?.author?.title || 'Genomatics Team'}
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatDate(displayPosts[0].metadata?.published_date || displayPosts[0].created_at)}
                      </p>
                    </div>
                  </div>
                  
                  <Link
                    href={`/blog/${displayPosts[0].slug}`}
                    className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105 inline-block"
                  >
                    Read Full Article
                  </Link>
                </div>
                
                {/* Featured Post Image */}
                <div className="relative">
                  {displayPosts[0].metadata?.featured_image?.imgix_url ? (
                    <img
                      src={`${displayPosts[0].metadata.featured_image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
                      alt={displayPosts[0].title}
                      className="w-full h-80 object-cover rounded-xl shadow-lg"
                    />
                  ) : (
                    <div className="w-full h-80 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl shadow-lg flex items-center justify-center">
                      <div className="text-white text-6xl opacity-80">🧬</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recent Posts Grid */}
        {displayPosts.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayPosts.slice(1, 4).map((post, index) => (
                <motion.article
                  key={post.slug}
                  className="group bg-white rounded-xl border border-gray-200 hover:border-primary-300 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Post Image */}
                  <div className="relative h-48 overflow-hidden">
                    {post.metadata?.featured_image?.imgix_url ? (
                      <img
                        src={`${post.metadata.featured_image.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${getCategoryColor(post.metadata?.category || 'research')} flex items-center justify-center`}>
                        <div className="text-white text-4xl opacity-80">📚</div>
                      </div>
                    )}
                  </div>
                  
                  {/* Post Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getCategoryColor(post.metadata?.category || 'research')}`}>
                        {post.metadata?.category || 'Research'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {post.metadata?.read_time || 5} min read
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {post.metadata?.excerpt || 'Discover the latest insights from our research team.'}
                    </p>
                    
                    {/* Tags */}
                    {post.metadata?.tags && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {post.metadata.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-gray-900">
                          {post.metadata?.author?.title || 'Genomatics Team'}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500">
                        {formatDate(post.metadata?.published_date || post.created_at)}
                      </p>
                    </div>
                  </div>
                  
                  {/* Read More Link */}
                  <div className="px-6 pb-6">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors"
                    >
                      Read More →
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-br from-primary-50 to-blue-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Stay Informed About Latest Research
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest insights in genomics research, 
              bioinformatics innovations, and IT solutions delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/blog"
                className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                Read All Articles
              </Link>
              <Link
                href="/newsletter"
                className="btn-secondary bg-white hover:bg-gray-50 text-primary-700 px-8 py-3 rounded-lg font-semibold border border-primary-300 transition-all duration-200"
              >
                Stay Informed
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}