import { createBucketClient } from '@cosmicjs/sdk'
import { TeamMember, Service, BlogPost, PortfolioItem, Appointment, NewsletterSubscription, CompanyInfo } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Team members
export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'team-members' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return (response.objects as TeamMember[]).sort((a, b) => {
      const orderA = a.metadata?.order || 999;
      const orderB = b.metadata?.order || 999;
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch team members');
  }
}

export async function getTeamMemberBySlug(slug: string): Promise<TeamMember | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'team-members',
      slug
    }).depth(1);
    
    return response.object as TeamMember;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch team member');
  }
}

// Services
export async function getServices(): Promise<Service[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Service[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch services');
  }
}

export async function getServicesByCategory(category: 'genomics-bioinformatics' | 'it-solutions'): Promise<Service[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'services',
        'metadata.category': category
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Service[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch services by category');
  }
}

// Blog posts
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'blog-posts' })
      .props(['id', 'title', 'slug', 'content', 'metadata'])
      .depth(2);
    
    return (response.objects as BlogPost[]).sort((a, b) => {
      const dateA = new Date(a.metadata?.published_date || a.created_at).getTime();
      const dateB = new Date(b.metadata?.published_date || b.created_at).getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch blog posts');
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'blog-posts',
      slug
    }).depth(2);
    
    return response.object as BlogPost;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch blog post');
  }
}

// Portfolio items
export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'portfolio-items' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return (response.objects as PortfolioItem[]).sort((a, b) => {
      const dateA = new Date(a.metadata?.completion_date || '').getTime();
      const dateB = new Date(b.metadata?.completion_date || '').getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch portfolio items');
  }
}

// Appointments
export async function createAppointment(appointmentData: Omit<Appointment, 'id' | 'created_at' | 'modified_at'>): Promise<Appointment> {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'appointments',
      title: `Consultation - ${appointmentData.title}`,
      metadata: appointmentData.metadata
    });
    
    return response.object as Appointment;
  } catch (error) {
    console.error('Error creating appointment:', error);
    throw new Error('Failed to create appointment');
  }
}

// Newsletter subscriptions
export async function createNewsletterSubscription(email: string, name?: string): Promise<NewsletterSubscription> {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'newsletter-subscriptions',
      title: `Newsletter - ${email}`,
      metadata: {
        email,
        name: name || '',
        subscription_date: new Date().toISOString(),
        status: 'Active'
      }
    });
    
    return response.object as NewsletterSubscription;
  } catch (error) {
    console.error('Error creating newsletter subscription:', error);
    throw new Error('Failed to create newsletter subscription');
  }
}

// Company information
export async function getCompanyInfo(): Promise<CompanyInfo | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'company-info'
    }).depth(1);
    
    return response.object as CompanyInfo;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch company info');
  }
}