import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Content {
  id: string;
  title: string;
  description: string;
  type: 'movie' | 'series' | 'documentary';
  thumbnail_url: string;
  banner_url: string;
  rating: number;
  release_year: number;
  is_premium: boolean;
  category_id?: string;
  genre?: string;
  created_at?: string;
}

export interface Channel {
  id: string;
  name: string;
  logo_url: string;
  is_premium: boolean;
  category: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  max_screens: number;
  quality: string;
}
