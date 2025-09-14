'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Service } from '@/types'

interface ServicesSectionProps {
  services: Service[]
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const genomicsServices = services.filter(service => service.metadata?.category === 'genomics-bioinformatics')
  const itServices = services.filter(service => service.metadata?.category === 'it-solutions')

  const serviceCategories = [
    {
      title: 'Genomics & Bioinformatics Services',
      description: 'Advanced multi-omics analysis and computational biology solutions',
      services: genomicsServices.length > 0 ? genomicsServices : [
        { title: 'Genomics Analysis', metadata: { description: 'Comprehensive genome sequencing and analysis' } },
        { title: 'Transcriptomics', metadata: { description: 'RNA sequencing and gene expression analysis' } },
        { title: 'Proteomics', metadata: { description: 'Protein identification and quantification' } },
        { title: 'Pharmacogenomics', metadata: { description: 'Drug-gene interaction analysis' } },
        { title: 'Metagenomics', metadata: { description: 'Microbial community analysis' } },
        { title: 'Molecular Docking', metadata: { description: 'Drug-target interaction prediction' } },
        { title: 'Systems Biology', metadata: { description: 'Biological network analysis' } },
        { title: 'Data Analysis', metadata: { description: 'Statistical and computational analysis' } }
      ] as Service[],
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-100'
    },
    {
      title: 'IT Solutions Services',
      description: 'Cutting-edge technology solutions and digital transformation',
      services: itServices.length > 0 ? itServices : [
        { title: 'Website Development', metadata: { description: 'Modern, responsive web applications' } },
        { title: 'App Development', metadata: { description: 'Mobile and desktop applications' } },
        { title: 'AI-Powered Solutions', metadata: { description: 'Machine learning and AI integration' } },
        { title: 'Cloud Integration', metadata: { description: 'Scalable cloud infrastructure' } },
        { title: 'Data Management', metadata: { description: 'Database design and optimization' } },
        { title: 'Server Setup', metadata: { description: 'High-performance server configuration' } },
        { title: 'IT Consulting', metadata: { description: 'Strategic technology guidance' } },
        { title: 'Digital Solutions', metadata: { description: 'End-to-end digital transformation' } }
      ] as Service[],
      gradient: 'from-green-500 to-teal-600',
      bgGradient: 'from-green-50 to-teal-100'
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">Expert Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions combining cutting-edge genomics research with advanced IT technologies 
            to deliver innovative results for healthcare, biotechnology, and digital agriculture.
          </p>
        </motion.div>

        {/* Service Categories */}
        <div className="space-y-20">
          {serviceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Category Header */}
              <div className={`relative rounded-2xl bg-gradient-to-br ${category.bgGradient} p-8 mb-12`}>
                <div className="text-center">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {category.title}
                  </h3>
                  <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.services.slice(0, 8).map((service, index) => (
                  <motion.div
                    key={service.title}
                    className="group bg-white rounded-xl border border-gray-200 hover:border-primary-300 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <div className="w-6 h-6 bg-white rounded opacity-80"></div>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.metadata?.description || 'Advanced solution tailored to your specific requirements.'}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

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
              Ready to Transform Your Research or Business?
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Our expert team is ready to help you leverage cutting-edge technologies 
              and scientific expertise to achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/services"
                className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                View All Services
              </Link>
              <Link
                href="/book-consultation"
                className="btn-secondary bg-white hover:bg-gray-50 text-primary-700 px-8 py-3 rounded-lg font-semibold border border-primary-300 transition-all duration-200"
              >
                Book Free Consultation
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}