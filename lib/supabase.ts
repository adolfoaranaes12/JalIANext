import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

// Only create real client if properly configured
const isConfigured = supabaseUrl && supabaseAnonKey && 
  !supabaseUrl.includes('your_supabase_url_here') && 
  !supabaseAnonKey.includes('your_supabase_anon_key_here');

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export type Lead = {
  id?: string;
  created_at?: string;
  name: string;
  email: string;
  role?: string;
  company?: string;
  phone?: string;
  niche?: string;
  utm_source?: string;
  utm_campaign?: string;
  consent?: boolean;
};

export type FunnelEvent = {
  id?: string;
  created_at?: string;
  lead_email: string;
  event: string;
  meta?: any;
};
