'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { TeamMember } from '@/types'

interface TeamSectionProps {
  teamMembers: TeamMember[]
}

export default function TeamSection({ teamMembers }: TeamSectionProps) {
  // Default team data if no team members from CMS
  const defaultTeamMembers = [
    {
      title: 'Dr. Athar Hussain',
      metadata: {
        role: 'Founder & CEO',
        expertise: 'Genomics & Bioinformatics Expert',
        education: 'PhD',
        category: 'leadership',
        bio: 'Leading genomics research with expertise in multi-omics analysis and computational biology.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Dr. Sibtain Haider',
      metadata: {
        role: 'Co-Founder',
        expertise: 'Molecular Biology Expert',
        education: 'PhD',
        category: 'leadership',
        bio: 'Expert in molecular biology and protein analysis with extensive research experience.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Aquib Nazar',
      metadata: {
        role: 'Co-Founder & Project Manager',
        expertise: 'Project Management & Research',
        education: 'PhD Scholar',
        category: 'leadership',
        bio: 'Experienced project manager coordinating complex multi-omics research projects.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Dr. Tahir Hussain',
      metadata: {
        role: 'Senior Visiting Scientist',
        expertise: 'Computational Biology',
        education: 'PhD Scholar',
        category: 'scientists',
        bio: 'Specialist in computational approaches to biological systems and data analysis.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Adnan Shoukat',
      metadata: {
        role: 'Senior Visiting Scientist',
        expertise: 'Bioinformatics',
        education: 'MPhil',
        category: 'scientists',
        bio: 'Expert in bioinformatics pipeline development and genomic data interpretation.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Kaokab Imran',
      metadata: {
        role: 'Senior Visiting Scientist',
        expertise: 'Systems Biology',
        education: 'BS',
        category: 'scientists',
        bio: 'Focused on systems-level analysis of biological networks and pathways.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Dr. Ayesha Ameen',
      metadata: {
        role: 'Senior Visiting Scientist',
        expertise: 'Proteomics Research',
        education: 'PhD Scholar',
        category: 'scientists',
        bio: 'Specialist in protein identification, quantification, and functional analysis.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format' }
      }
    },
    {
      title: 'Aqsa Anwer',
      metadata: {
        role: 'Researcher',
        expertise: 'Genomics Analysis',
        education: 'MPhil',
        category: 'researchers',
        bio: 'Conducting cutting-edge research in genomics and transcriptomics analysis.',
        photo: { imgix_url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&auto=format' }
      }
    }
  ] as TeamMember[]

  const displayMembers = teamMembers.length > 0 ? teamMembers : defaultTeamMembers

  const getTeamMembersByCategory = (category: string) => {
    return displayMembers.filter(member => member.metadata?.category === category)
  }

  const teamCategories = [
    { 
      title: 'Leadership Team', 
      category: 'leadership', 
      description: 'Visionary leaders driving scientific innovation and research excellence' 
    },
    { 
      title: 'Senior Scientists', 
      category: 'scientists', 
      description: 'Experienced researchers advancing multi-omics and computational biology' 
    },
    { 
      title: 'Research Team', 
      category: 'researchers', 
      description: 'Dedicated researchers conducting cutting-edge genomics and bioinformatics studies' 
    }
  ]

  return (
    <section id="team" className="py-20 bg-white">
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">Expert Team</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our world-class team of genomics researchers, bioinformatics experts, and IT professionals 
            dedicated to solving complex multi-omics challenges with artificial intelligence.
          </p>
        </motion.div>

        {/* Team Categories */}
        {teamCategories.map((category, categoryIndex) => {
          const categoryMembers = getTeamMembersByCategory(category.category)
          
          if (categoryMembers.length === 0) return null

          return (
            <motion.div
              key={category.category}
              className="mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Category Header */}
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{category.title}</h3>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">{category.description}</p>
              </div>

              {/* Team Members Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {categoryMembers.map((member, index) => (
                  <motion.div
                    key={member.title}
                    className="group bg-white rounded-xl border border-gray-200 hover:border-primary-300 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {/* Profile Photo */}
                    <div className="text-center mb-6">
                      <div className="relative mx-auto w-24 h-24 mb-4">
                        {member.metadata?.photo?.imgix_url ? (
                          <img
                            src={`${member.metadata.photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                            alt={member.title}
                            className="w-full h-full rounded-full object-cover border-4 border-primary-100 group-hover:border-primary-300 transition-colors"
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center border-4 border-primary-100 group-hover:border-primary-300 transition-colors">
                            <span className="text-white font-bold text-xl">
                              {member.title.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Name */}
                      <h4 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                        {member.title}
                      </h4>

                      {/* Role & Education */}
                      <p className="text-primary-600 font-semibold text-sm mb-1">
                        {member.metadata?.role}
                      </p>
                      <p className="text-gray-500 text-sm mb-3">
                        {member.metadata?.education}
                      </p>

                      {/* Expertise */}
                      <div className="bg-primary-50 rounded-lg px-3 py-2 mb-4">
                        <p className="text-primary-700 font-medium text-xs">
                          {member.metadata?.expertise}
                        </p>
                      </div>

                      {/* Bio */}
                      {member.metadata?.bio && (
                        <p className="text-gray-600 text-sm text-left leading-relaxed">
                          {member.metadata.bio}
                        </p>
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
              Want to Work with Our Expert Team?
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Our multidisciplinary team is ready to collaborate on your next genomics research project 
              or IT solution. Let's discuss how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/team"
                className="btn-primary bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                View Full Team
              </Link>
              <Link
                href="/book-consultation"
                className="btn-secondary bg-white hover:bg-gray-50 text-primary-700 px-8 py-3 rounded-lg font-semibold border border-primary-300 transition-all duration-200"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}