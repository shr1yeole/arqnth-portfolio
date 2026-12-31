export interface Project {
  id: string;
  title: string;
  slug: string;
  location: string;
  project_type: string;
  year: number;
  area?: string;
  short_description?: string;
  description: string;
  design_approach?: string;
  credits?: {
    principal_architect?: string;
    lead_designer?: string;
    structural_engineer?: string;
    landscape_collaborator?: string;
    environmental_modeling?: string;
    photography?: string;
    [key: string]: string | undefined;
  };
  cover_image: string;
  cover_preview_url?: string;
  gallery_images: {
    id?: string;
    url: string;
    preview_url?: string;
    alt_text?: string;
    title?: string;
    caption?: string;
    specimen_ref?: string;
    sort_order?: number;
  }[];
  additional_content?: {
    concept_title?: string;
    concept_text?: string;
    massing_heading?: string;
    massing_text?: string;
    materials?: {
      name: string;
      origin: string;
      finish: string;
      spec: string;
    }[];
    assemblage_phases?: {
      phase: string;
      title: string;
      desc: string;
    }[];
  };
  sort_order: number;
  is_featured?: boolean;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image: string;
  published_at: string;
  category?: string;
  read_time?: string;
  citation_ref?: string;
  is_featured?: boolean;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials?: string;
  biography: string;
  image_url: string;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  location?: string;
  department?: string;
  commitment?: string;
  description: string;
  application_instructions: string;
  responsibilities?: string[];
  qualifications?: string[];
  is_open: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Enquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  portfolio_url?: string;
  subject: string;
  message: string;
  enquiry_type: string;
  created_at?: string;
  updated_at?: string;
}

export interface StudioInfo {
  id: string;
  eyebrow?: string | null;
  headline: string;
  description: string;
  hero_image_url: string;
  hero_preview_url?: string;
  is_published: boolean;
}

export interface StudioImageItem {
  id: string;
  studio_id: string;
  image_url: string;
  preview_url?: string;
  alt_text: string;
  band: 1 | 2;
  grid_class: string | null;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export type CareerApplicationStatus =
  | "new"
  | "reviewing"
  | "shortlisted"
  | "rejected"
  | "hired";

export interface CareerApplication {
  id: string;
  applicant_name: string;
  email: string;
  phone?: string | null;
  position?: string | null;
  portfolio_url: string;
  resume_path?: string | null;
  cover_letter?: string | null;
  admin_notes?: string | null;
  status: CareerApplicationStatus;
  created_at: string;
  updated_at?: string;
}

