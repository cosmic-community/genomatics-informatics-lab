'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutSection() {
  const stats = [
    { label: 'Years of Experience', value: '8+' },
    { label: 'Research Projects', value: '500+' },
    { label: 'Publications', value: '50+' },
    { label: 'Client Satisfaction', value: '99%' },
  ]

  const features = [
    {
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms for multi-omics data interpretation',
      icon: '🤖'
    },
    {
      title: 'Expert Team',
      description: 'PhD-qualified researchers and experienced IT professionals',
      icon: '👨‍🔬'
    },
    {
      title: 'Cutting-edge Technology',
      description: 'Latest bioinformatics tools and computational infrastructure',
      icon: '⚡'
    },
    {
      title: 'Global Reach',
      description: 'Serving clients worldwide with remote collaboration capabilities',
      icon: '🌍'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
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
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">Genomatics Lab</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading research company dedicated to solving multi-omics mysteries with Artificial Intelligence, 
            based in Lahore, Pakistan, with a global vision for scientific advancement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Pioneering Multi-Omics Research with AI Innovation
            </h3>
            
            <div className="prose prose-lg text-gray-600 mb-8">
              <p>
                Genomatics & Informatics Lab combines cutting-edge genomics research with advanced 
                computational sciences and IT solutions. Our expert team applies machine learning 
                to healthcare, biotechnology, and digital agriculture while providing comprehensive 
                IT services to support technology-driven growth.
              </p>
              
              <p>
                We specialize in genomics, transcriptomics, proteomics, pharmacogenomics, metagenomics, 
                computational biology, systems biology, molecular docking, molecular dynamics simulation, 
                and drug discovery. Our IT solutions include website development, app development, 
                data management systems, AI-powered solutions, cloud integration, and server setup.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="space-y-6 mb-8">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Our Mission</h4>
                <p className="text-gray-600">
                  To deliver accurate and reliable multi-omics analysis and IT solutions using 
                  cutting-edge technologies, empowering research institutions and businesses 
                  to achieve breakthrough discoveries and digital transformation.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Our Vision</h4>
                <p className="text-gray-600">
                  To be the leading research company in multi-omics analysis and AI-powered 
                  solutions, contributing to global scientific advancement and technological 
                  innovation in healthcare, biotechnology, and digital agriculture.
                </p>
              </div>
            </div>

            <Link
              href="/team"
              className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105 inline-block"
            >
              Meet Our Expert Team
            </Link>
          </motion.div>

          {/* Features & Stats */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{feature.icon}</div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location */}
            <div className="bg-gradient-to-br from-primary-50 to-blue-100 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">📍 Our Location</h4>
              <p className="text-gray-700">
                <strong>Genomatics & Informatics Lab</strong><br />
                54000 Lahore, Punjab, Pakistan<br />
                Phone: +92 326 406 5363
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}