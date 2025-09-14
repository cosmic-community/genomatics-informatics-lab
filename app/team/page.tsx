import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TeamSection from '@/components/TeamSection'
import { getTeamMembers } from '@/lib/cosmic'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Expert Team | Genomatics & Informatics Lab - Research Scientists',
  description: 'Meet our world-class team of genomics researchers, bioinformatics experts, and IT professionals dedicated to solving complex multi-omics challenges.',
}

export default async function TeamPage() {
  const teamMembers = await getTeamMembers()

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <TeamSection teamMembers={teamMembers} />
      </div>
      <Footer />
    </main>
  )
}