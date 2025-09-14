// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Team member interface
export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    role: string;
    expertise: string;
    bio?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    education: string;
    category: 'leadership' | 'scientists' | 'researchers' | 'junior';
    email?: string;
    linkedin?: string;
    order?: number;
  };
}

// Service interface
export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    description: string;
    category: 'genomics-bioinformatics' | 'it-solutions';
    icon?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    technologies?: string[];
    price_range?: string;
  };
}

// Blog post interface
export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    excerpt: string;
    author: TeamMember;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    category: 'genomics' | 'bioinformatics' | 'it-solutions' | 'research';
    tags?: string[];
    published_date: string;
    read_time?: number;
  };
}

// Portfolio item interface
export interface PortfolioItem extends CosmicObject {
  type: 'portfolio-items';
  metadata: {
    description: string;
    category: 'genomics-bioinformatics' | 'it-solutions';
    client?: string;
    completion_date: string;
    technologies: string[];
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    project_url?: string;
    case_study_url?: string;
  };
}

// Appointment interface
export interface Appointment extends CosmicObject {
  type: 'appointments';
  metadata: {
    client_name: string;
    client_email: string;
    client_phone?: string;
    service_type: 'genomics-bioinformatics' | 'it-solutions' | 'consultation';
    appointment_date: string;
    appointment_time: string;
    expert: TeamMember;
    status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
    message?: string;
    consultation_type: 'online' | 'in-person';
  };
}

// Newsletter subscription interface
export interface NewsletterSubscription extends CosmicObject {
  type: 'newsletter-subscriptions';
  metadata: {
    email: string;
    name?: string;
    subscription_date: string;
    status: 'Active' | 'Unsubscribed';
    interests?: string[];
  };
}

// Company information interface
export interface CompanyInfo extends CosmicObject {
  type: 'company-info';
  metadata: {
    address: string;
    phone: string;
    email: string;
    social_links: {
      facebook?: string;
      whatsapp?: string;
      twitter?: string;
      linkedin?: string;
    };
    business_hours: {
      weekdays: string;
      weekends: string;
    };
    about_text: string;
    mission_statement: string;
    vision_statement: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Form data types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  service_interest?: 'genomics-bioinformatics' | 'it-solutions' | 'both';
}

export interface AppointmentFormData {
  client_name: string;
  client_email: string;
  client_phone?: string;
  service_type: 'genomics-bioinformatics' | 'it-solutions' | 'consultation';
  preferred_date: string;
  preferred_time: string;
  expert_preference?: string;
  consultation_type: 'online' | 'in-person';
  message?: string;
}

export interface NewsletterFormData {
  email: string;
  name?: string;
  interests?: string[];
}

// Utility types
export type ServiceCategory = 'genomics-bioinformatics' | 'it-solutions';
export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
export type TeamCategory = 'leadership' | 'scientists' | 'researchers' | 'junior';

// Type guards
export function isTeamMember(obj: CosmicObject): obj is TeamMember {
  return obj.type === 'team-members';
}

export function isService(obj: CosmicObject): obj is Service {
  return obj.type === 'services';
}

export function isBlogPost(obj: CosmicObject): obj is BlogPost {
  return obj.type === 'blog-posts';
}

export function isPortfolioItem(obj: CosmicObject): obj is PortfolioItem {
  return obj.type === 'portfolio-items';
}