// Updated to use environment variables instead of hardcoded credentials
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/supabase';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log('🔍 Supabase Integration Client:');
console.log('URL:', SUPABASE_URL);
console.log('Expected:', 'https://pxgeceaofgpyvktgpror.supabase.co');
console.log('Match:', SUPABASE_URL === 'https://pxgeceaofgpyvktgpror.supabase.co' ? '✅' : '❌');

if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
  throw new Error('Missing Supabase environment variables in .env file');
}

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});