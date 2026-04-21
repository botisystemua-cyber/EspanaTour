import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from '@/shared/config/env';

export const supabase: SupabaseClient = createClient(
  env.supabaseUrl || 'http://localhost',
  env.supabaseAnonKey || 'public-anon-key-placeholder',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
