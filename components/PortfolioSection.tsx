'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { PortfolioItem } from '@/types'

interface PortfolioSectionProps {
  portfolioItems: PortfolioItem[]
}

export default function PortfolioSection({ portfolioItems }: PortfolioSectionProps) {
  // Default portfolio data if no items from CMS
  const defaultPortfolioItems = [
    {
      title: 'Cancer Genome Analysis Pipeline',
      metadata: {
        description: 'Comprehensive genomic analysis pipeline for cancer research including variant calling, mutation analysis, and therapeutic target identification.',
        category: 'genomics-bioinformatics',
        client: 'Research Institute',
        completion_date: '2024-01-15',
        technologies: ['Python', 'R', 'GATK', 'VEP', 'Machine Learning'],
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Pharmacogenomics Database Platform',
      metadata: {
        description: 'Web-based platform for pharmacogenomics data analysis and drug-gene interaction prediction using AI algorithms.',
        category: 'genomics-bioinformatics',
        client: 'Pharmaceutical Company',
        completion_date: '2023-11-30',
        technologies: ['React', 'Python', 'PostgreSQL', 'Machine Learning', 'Docker'],
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Microbiome Analysis Toolkit',
      metadata: {
        description: 'Advanced toolkit for microbiome diversity analysis, taxonomic classification, and functional annotation.',
        category: 'genomics-bioinformatics',
        client: 'Agricultural Research Center',
        completion_date: '2023-09-20',
        technologies: ['Python', 'QIIME2', 'R', 'Bioconductor', 'Shiny'],
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Healthcare Management System',
      metadata: {
        description: 'Comprehensive healthcare management platform with patient records, appointment scheduling, and AI-powered diagnostics.',
        category: 'it-solutions',
        client: 'Medical Center',
        completion_date: '2024-02-10',
        technologies: ['Next.js', 'Node.js', 'MongoDB', 'AI/ML', 'Cloud Infrastructure'],
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Agricultural Data Analytics Platform',
      metadata: {
        description: 'AI-powered platform for crop yield prediction, soil analysis, and precision agriculture recommendations.',
        category: 'it-solutions',
        client: 'AgriTech Company',
        completion_date: '2023-12-05',
        technologies: ['Python', 'TensorFlow', 'React', 'AWS', 'IoT Integration'],
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop&auto=format' }
      }
    },
    {
      title: 'Biotechnology Research Portal',
      metadata: {
        description: 'Collaborative research platform for biotechnology companies with project management and data sharing capabilities.',
        category: 'it-solutions',
        client: 'Biotech Consortium',
        completion_date: '2023-10-15',
        technologies: ['Vue.js', 'Express.js', 'PostgreSQL', 'Docker', 'Kubernetes'],
        featured_image: { imgix_url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop&auto=format' }
      }
    }
  ] as PortfolioItem[]

  const displayItems = portfolioItems.length > 0 ? portfolioItems : defaultPortfolioItems

  const genomicsItems = displayItems.filter(item => item.metadata?.category === 'genomics-bioinformatics')
  const itItems = displayItems.filter(item => item.metadata?.category === 'it-solutions')

  const portfolioCategories = [
    {
      title: 'Genomics & Bioinformatics Projects',
      items: genomicsItems,
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'IT Solutions Projects',
      items: itItems,
      gradient: 'from-green-500 to-teal-600'
    }
  ]

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our successful projects showcasing cutting-edge genomics research, 
            bioinformatics solutions, and innovative IT implementations across various industries.
          </p>
        </motion.div>

        {/* Portfolio Categories */}
        {portfolioCategories.map((category, categoryIndex) => {
          if (category.items.length === 0) return null

          return (
            <motion.div
              key={category.title}
              className="mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Category Header */}
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{category.title}</h3>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.slice(0, 6).map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden">
                      {item.metadata?.featured_image?.imgix_url ? (
                        <img
                          src={`${item.metadata.featured_image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                          <div className="text-white text-4xl opacity-80">🧬</div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${category.gradient}`}>
                          {item.metadata?.category === 'genomics-bioinformatics' ? 'Genomics' : 'IT Solutions'}
                        </span>
                        {item.metadata?.client && (
                          <span className="text-xs text-gray-500">
                            {item.metadata.client}
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                        {item.title}
                      </h4>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {item.metadata?.description || 'Innovative solution delivering exceptional results for our client.'}
                      </p>

                      {/* Technologies */}
                      {item.metadata?.technologies && (
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-1">
                            {item.metadata.technologies.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                            {item.metadata.technologies.length > 4 && (
                              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium">
                                +{item.metadata.technologies.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Completion Date */}
                      {item.metadata?.completion_date && (
                        <div className="flex items-center text-xs text-gray-500">
                          <span>Completed: {new Date(item.metadata.completion_date).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}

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
              Ready to Start Your Next Project?
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Let's discuss how our expertise in genomics research and IT solutions 
              can help you achieve breakthrough results for your next project.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                View All Projects
              </Link>
              <Link
                href="/contact"
                className="btn-secondary bg-white hover:bg-gray-50 text-primary-700 px-8 py-3 rounded-lg font-semibold border border-primary-300 transition-all duration-200"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}