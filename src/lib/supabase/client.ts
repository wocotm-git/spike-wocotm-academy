import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    // Retorna um cliente nulo ou loga um aviso para evitar que o build quebre
    console.warn("Supabase credentials missing during build")
    return null as any
  }

  return createBrowserClient(url, key)
}