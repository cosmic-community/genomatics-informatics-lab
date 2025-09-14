import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ServicesSection from '@/components/ServicesSection'
import { getServices } from '@/lib/cosmic'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Services | Genomatics & Informatics Lab - Genomics & IT Solutions',
  description: 'Comprehensive genomics, bioinformatics, computational biology, and IT solutions. Expert services in multi-omics analysis, AI-powered research, and digital transformation.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <ServicesSection services={services} />
      </div>
      <Footer />
    </main>
  )
}