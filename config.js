// config.js 
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yyzifsvejpqnlemicqfx.supabase.co'
const supabaseKey = 'sb_publishable_pcwbn1dvp0j9VK4lFOYOfQ_vXhxplHi'
export const supabase = createClient(supabaseUrl, supabaseKey)