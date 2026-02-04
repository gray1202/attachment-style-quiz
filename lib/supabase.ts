import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Debug: verify env vars are available (anon key length only, never log the key)
console.log("[Supabase] NEXT_PUBLIC_SUPABASE_URL:", supabaseUrl ? `defined (${supabaseUrl.length} chars)` : "undefined")
console.log("[Supabase] NEXT_PUBLIC_SUPABASE_ANON_KEY:", supabaseAnonKey ? "defined" : "undefined")

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase env: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set in .env.local"
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
