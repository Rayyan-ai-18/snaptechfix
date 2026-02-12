// Debug: Check what Supabase credentials are being used
console.log('🔍 Supabase Configuration Check:')
console.log('URL:', import.meta.env.VITE_SUPABASE_URL)
console.log('Key:', import.meta.env.VITE_SUPABASE_ANON_KEY?.substring(0, 20) + '...')
console.log('Expected URL:', 'https://pxgeceaofgpyvktgpror.supabase.co')
console.log('Match:', import.meta.env.VITE_SUPABASE_URL === 'https://pxgeceaofgpyvktgpror.supabase.co' ? '✅' : '❌')
