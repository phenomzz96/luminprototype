import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

export const SUPABASE_URL = rawUrl.replace(/\/+$/, '');
export const SUPABASE_ANON_KEY = rawKey;
export const BUCKET =
  (import.meta.env.VITE_SUPABASE_BUCKET as string | undefined)?.trim() || 'lumin-media';

/** true khi đã điền biến môi trường thật (không phải giá trị mẫu trong .env.example). */
export const isSupabaseConfigured =
  Boolean(SUPABASE_URL && SUPABASE_ANON_KEY) &&
  !SUPABASE_URL.includes('your-project-ref') &&
  SUPABASE_ANON_KEY !== 'your-anon-public-key';

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase chưa được cấu hình. Hãy đặt VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY (xem README).',
    );
  }
  return supabase;
}
