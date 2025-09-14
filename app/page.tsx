import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import AboutSection from '@/components/AboutSection'
import TeamSection from '@/components/TeamSection'
import PortfolioSection from '@/components/PortfolioSection'
import BlogSection from '@/components/BlogSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import { getTeamMembers, getServices, getBlogPosts, getPortfolioItems } from '@/lib/cosmic'

export default async function HomePage() {
  // Fetch all data needed for the homepage
  const [teamMembers, services, blogPosts, portfolioItems] = await Promise.all([
    getTeamMembers(),
    getServices(),
    getBlogPosts(),
    getPortfolioItems()
  ])

  // Limit data for homepage display
  const featuredTeamMembers = teamMembers.slice(0, 8)
  const featuredBlogPosts = blogPosts.slice(0, 3)
  const featuredPortfolioItems = portfolioItems.slice(0, 6)

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection services={services} />
      <AboutSection />
      <TeamSection teamMembers={featuredTeamMembers} />
      <PortfolioSection portfolioItems={featuredPortfolioItems} />
      <BlogSection blogPosts={featuredBlogPosts} />
      <ContactSection />
      <Footer />
    </main>
  )
}