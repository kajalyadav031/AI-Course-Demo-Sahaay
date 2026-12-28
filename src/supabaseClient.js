import { createClient } from '@supabase/supabase-js'

// These two values come from a local file named .env.local (see .env.example).
// The anon key is the public key designed for browsers. Row Level Security
// limits what it can read. Never put the service_role key or the database
// password in this project.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// If the values are missing, this is null and the app uses its built-in demo FAQs.
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null
