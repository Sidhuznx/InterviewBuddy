import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Moderator';
  avatar_url: string;
  contact_number: string;
  address: string;
  gender: string;
  date_of_birth: string | null;
  domicile: string;
  education: EducationItem[];
  skills: string[];
  projects: string[];
  experience: ExperienceItem[];
  created_at: string;
  updated_at: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  course: string;
  year: string;
  grade: string;
};

export type ExperienceItem = {
  domain: string;
  subdomain: string;
  years: string;
};
