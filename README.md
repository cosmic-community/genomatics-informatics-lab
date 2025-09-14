# Genomatics & Informatics Lab

![Genomatics Lab Preview](https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=1200&h=300&fit=crop&auto=format)

A modern, professional website for Genomatics & Informatics Lab - Pakistan's leading research company dedicated to solving multi-omics mysteries with Artificial Intelligence. Features a cutting-edge design inspired by genomics.com with 3D visualizations, interactive elements, and comprehensive service showcases.

## ✨ Features

- **Modern Scientific Design**: Inspired by genomics.com with 3D molecular visualizations and professional aesthetics
- **Dual Service Categories**: Comprehensive showcase of Genomics & Bioinformatics and IT Solutions services
- **Interactive Team Directory**: Professional profiles for all team members with expertise and roles
- **Appointment Booking System**: Integrated consultation scheduling with expert selection and email/WhatsApp confirmations
- **Dynamic Blog & Portfolio**: Showcase research achievements and case studies
- **Responsive Design**: Optimized for all devices with smooth animations and transitions
- **SEO Optimized**: Fast-loading, search engine friendly with proper meta tags
- **Contact Integration**: Multiple communication channels including WhatsApp business integration

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68c6c6060a2eeaef39f42d30&clone_repository=68c6cd200a2eeaef39f42d40)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> I want to redesign my website https://www.genomatics.net with a modern, professional, and 3D dynamic design similar to https://www.genomics.com but using my own data and branding. The header design and overall body layout should be the same as genomics.com, including navigation style, hero section, interactive elements, and section alignment. Genomatics & Informatics Lab (Genomatics) is a research-focused company based in Lahore, Pakistan, dedicated to solving multi-omics mysteries with Artificial Intelligence. We provide two main categories of services: Genomics & Bioinformatics Services (genomics, transcriptomics, proteomics, pharmacogenomics, metagenomics, computational biology, systems biology, bioinformatics pipelines, molecular docking, molecular dynamics simulation, drug discovery, and data analysis) and IT Solutions Services (website development, app development, data management systems, AI-powered solutions, cloud integration, server setup, and IT consulting). Our expert team combines genomics, bioinformatics, computational sciences, and IT development skills to deliver accurate and reliable results with cutting-edge technologies. We apply machine learning to healthcare, biotechnology, and digital agriculture, while also providing IT services to support businesses with technology-driven growth. The website must include structured sections such as Home, Services (divided into Genomics & Bioinformatics and IT Solutions), About Us, Portfolio, Blog, Contact, and a detailed Our Team section. The team should display members with names, roles, and expertise, such as: Athar Hussain, PhD (Founder/CEO, Genomics & Bioinformatics Expert), Sibtain Haider, PhD (Co-Founder, Molecular Biology Expert), Aquib Nazar, PhD Scholar (Co-Founder & Project Manager), Tahir Hussain, PhD Scholar (Senior Visiting Scientist), Adnan Shoukat, MPhil (Senior Visiting Scientist), Kaokab Imran, BS (Senior Visiting Scientist), Ayesha Ameen, PhD Scholar (Senior Visiting Scientist), Aqsa Anwer, MPhil (Researcher), Javeria Shaukat, BS (Researcher), Nadir Zaman, BS (Researcher), Muhammed Asim, BS (Junior Scientist), and Zulqarnain, BS Computer Science (Junior Scientist). The design should allow profile photos/avatars for each member with clean cards or profile layouts. The site should also feature clear calls-to-action like "Book Now" and "Stay Informed" for newsletter subscriptions. Please ensure the site is responsive, fast-loading, SEO-friendly, and user-friendly, with interactive 3D visuals, smooth animations, and dynamic scientific and technological design elements that mirror the style of genomics.com. All demo content should be replaced with my actual content from Genomatics.net, including company name, services, address (54000 Lahore, Punjab, Pakistan), phone number (+923264065363), and social links (Facebook, WhatsApp, X, LinkedIn). In addition, integrate a Consultation Schedule / Appointment Booking System that allows clients to select available time slots, book consultations with our experts online, and receive confirmations via email or WhatsApp. The final output should look visually stunning, modern, and scientific while staying true to the Genomatics brand.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠 Technologies Used

- **Next.js 15**: React framework for production
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations and 3D effects
- **React Hook Form**: Form handling and validation
- **Cosmic CMS**: Headless content management
- **Three.js/React Three Fiber**: 3D molecular visualizations
- **Resend**: Email notifications for appointments
- **React Select**: Enhanced dropdown components

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with bucket access

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up environment variables in `.env.local`:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   RESEND_API_KEY=your-resend-api-key
   ```

4. Run the development server:
   ```bash
   bun run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) to see the application

## 📊 Cosmic SDK Examples

### Fetching Team Members
```typescript
const { objects: teamMembers } = await cosmic.objects
  .find({ type: 'team-members' })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

### Creating Appointment Booking
```typescript
await cosmic.objects.insertOne({
  type: 'appointments',
  title: `Consultation - ${clientName}`,
  metadata: {
    client_name: clientName,
    email: clientEmail,
    service_type: selectedService,
    appointment_date: selectedDate,
    expert_id: selectedExpert.id,
    status: 'Pending'
  }
})
```

### Managing Blog Posts
```typescript
const { objects: posts } = await cosmic.objects
  .find({ 
    type: 'posts',
    'metadata.category': 'genomics'
  })
  .props(['title', 'slug', 'content', 'metadata'])
  .sort('created_at', -1)
  .depth(2)
```

## 🧬 Cosmic CMS Integration

This application uses Cosmic CMS to manage:

- **Team Members**: Complete profiles with photos, roles, and expertise
- **Services**: Genomics & Bioinformatics and IT Solutions categories
- **Blog Posts**: Research articles and company updates
- **Portfolio Items**: Case studies and project showcases
- **Appointments**: Consultation booking and scheduling
- **Company Information**: Contact details and social media links

The content model supports the dual nature of Genomatics' business with separate object types for scientific services and IT solutions, allowing for targeted content delivery and expert matching.

## 🚀 Deployment Options

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Configure environment variables in the Vercel dashboard
3. Deploy automatically on every commit

### Netlify
1. Connect your repository to Netlify
2. Set build command: `bun run build`
3. Set publish directory: `out` (for static export)
4. Configure environment variables

### Environment Variables for Production
- `COSMIC_BUCKET_SLUG`: Your Cosmic bucket identifier
- `COSMIC_READ_KEY`: Read access key from Cosmic
- `COSMIC_WRITE_KEY`: Write access key for appointments
- `RESEND_API_KEY`: Email service for appointment confirmations

<!-- README_END -->