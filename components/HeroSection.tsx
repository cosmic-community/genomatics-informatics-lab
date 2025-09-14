'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import MolecularVisualization from './MolecularVisualization'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      {/* Molecular Background */}
      <div className="absolute inset-0 z-0">
        <MolecularVisualization />
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 z-10 dna-helix opacity-20"></div>
      
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center px-6 py-2 rounded-full bg-white/80 backdrop-blur-md border border-primary-200 text-primary-700 font-medium mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse"></span>
            AI-Powered Multi-Omics Research
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Solving Multi-Omics
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-blue-600 to-indigo-600">
              Mysteries with AI
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Genomatics & Informatics Lab combines cutting-edge genomics, bioinformatics, 
            computational sciences, and IT solutions to deliver accurate and reliable results 
            for healthcare, biotechnology, and digital agriculture.
          </motion.p>

          {/* Statistics */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">500+</div>
              <div className="text-sm text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">12+</div>
              <div className="text-sm text-gray-600">Expert Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">50+</div>
              <div className="text-sm text-gray-600">Research Publications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">99%</div>
              <div className="text-sm text-gray-600">Client Satisfaction</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <Link
              href="/services"
              className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
            >
              Explore Our Services
            </Link>
            <Link
              href="/book-consultation"
              className="btn-secondary bg-white/80 backdrop-blur-md hover:bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg border border-primary-200 transition-all duration-200 hover:shadow-lg w-full sm:w-auto"
            >
              Book Consultation
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 mb-2">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-primary-300 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-primary-500 rounded-full mt-2 animate-bounce"></div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}