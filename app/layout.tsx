import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CosmicBadge from '@/components/CosmicBadge'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Genomatics & Informatics Lab | AI-Powered Multi-Omics Research | Lahore, Pakistan',
  description: 'Leading research company in Lahore, Pakistan, dedicated to solving multi-omics mysteries with Artificial Intelligence. Expert genomics, bioinformatics, computational biology, and IT solutions services.',
  keywords: 'genomics, bioinformatics, AI research, multi-omics, computational biology, systems biology, molecular docking, drug discovery, IT solutions, machine learning, Pakistan, Lahore',
  authors: [{ name: 'Genomatics & Informatics Lab' }],
  creator: 'Genomatics & Informatics Lab',
  publisher: 'Genomatics & Informatics Lab',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.genomatics.net',
    title: 'Genomatics & Informatics Lab | AI-Powered Multi-Omics Research',
    description: 'Leading research company dedicated to solving multi-omics mysteries with Artificial Intelligence. Expert genomics, bioinformatics, and IT solutions.',
    siteName: 'Genomatics & Informatics Lab',
    images: [{
      url: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=1200&h=630&fit=crop&auto=format',
      width: 1200,
      height: 630,
      alt: 'Genomatics & Informatics Lab - AI-Powered Multi-Omics Research',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Genomatics & Informatics Lab | AI-Powered Multi-Omics Research',
    description: 'Leading research company dedicated to solving multi-omics mysteries with Artificial Intelligence.',
    images: ['https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=1200&h=630&fit=crop&auto=format'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        {children}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}