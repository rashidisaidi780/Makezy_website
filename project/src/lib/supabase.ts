import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Service {
  id: string;
  name: string;
  category: 'software' | 'hardware';
  description: string;
  price: number;
  icon: string;
  created_at: string;
}

export interface Booking {
  id?: string;
  service_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  preferred_date: string;
  message?: string;
  status?: string;
  created_at?: string;
}
