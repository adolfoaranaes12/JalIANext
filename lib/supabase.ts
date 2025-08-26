import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
