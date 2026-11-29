import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { friendlyError } from '../lib/errors';

interface AuthState {
  session: Session | null;
  email: string | null;
  isAdmin: boolean;
  /** true trong lúc đang khôi phục phiên hoặc kiểm tra quyền quản trị */
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionReady, setSessionReady] = useState(!supabase);
  // Kết quả kiểm tra quyền gắn với user id đã kiểm tra, tránh "nháy" màn hình không có quyền
  const [adminCheck, setAdminCheck] = useState<{ userId: string | null; isAdmin: boolean }>({
    userId: null,
    isAdmin: false,
  });

  // Khôi phục & theo dõi phiên đăng nhập (được lưu trong localStorage bởi supabase-js)
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setSessionReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      setSessionReady(true);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Kiểm tra tài khoản có trong bảng admin_users hay không (RLS chỉ cho đọc dòng của chính mình)
  const userId = session?.user.id ?? null;
  useEffect(() => {
    if (!supabase || !userId) return;
    let active = true;
    supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (active) setAdminCheck({ userId, isAdmin: !error && Boolean(data) });
      });
    return () => {
      active = false;
    };
  }, [userId]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) throw new Error('Supabase chưa được cấu hình.');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw new Error(friendlyError(error));
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setAdminCheck({ userId: null, isAdmin: false });
  }, []);

  const isAdmin = Boolean(userId) && adminCheck.userId === userId && adminCheck.isAdmin;
  const checkingAdmin = Boolean(userId) && adminCheck.userId !== userId;

  const value = useMemo<AuthState>(
    () => ({
      session,
      email: session?.user.email ?? null,
      isAdmin,
      loading: !sessionReady || checkingAdmin,
      signIn,
      signOut,
    }),
    [session, isAdmin, sessionReady, checkingAdmin, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth phải được dùng bên trong <AuthProvider>.');
  return ctx;
}
