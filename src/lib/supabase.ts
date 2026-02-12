import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug: Log what credentials are being used
console.log('🔍 Supabase Client Initialization:');
console.log('URL from env:', supabaseUrl);
console.log('Key from env:', supabaseAnonKey?.substring(0, 30) + '...');
console.log('Expected URL:', 'https://pxgeceaofgpyvktgpror.supabase.co');
console.log('Match:', supabaseUrl === 'https://pxgeceaofgpyvktgpror.supabase.co' ? '✅ CORRECT' : '❌ WRONG - Clear browser cache!');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables. Please check your .env file.');
  throw new Error('Missing Supabase credentials');
}

if (supabaseUrl !== 'https://pxgeceaofgpyvktgpror.supabase.co') {
  console.error('❌ WRONG SUPABASE URL DETECTED!');
  console.error('Current:', supabaseUrl);
  console.error('Expected:', 'https://pxgeceaofgpyvktgpror.supabase.co');
  console.error('🔧 FIX: Hard refresh browser (Ctrl+Shift+R or Ctrl+F5)');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
