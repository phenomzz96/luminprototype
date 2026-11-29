import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { SetupNotice } from '../../components/admin/SetupNotice';
import { Brand } from '../../components/public/Navbar';
import { Button } from '../../components/ui/Button';
import { TextField } from '../../components/ui/Field';
import { PageSpinner } from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabase';

export default function LoginPage() {
  const { session, isAdmin, loading, signIn } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isSupabaseConfigured) return <SetupNotice />;
  if (loading && !submitting) return <PageSpinner label="Đang kiểm tra phiên đăng nhập…" />;

  const from = (location.state as { from?: string } | null)?.from || '/admin';
  if (session && isAdmin) return <Navigate to={from} replace />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Vui lòng nhập email và mật khẩu.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-5 py-16">
      <div className="glow-orb pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 opacity-60" aria-hidden />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Brand name="LUMIN" />
        </div>
        <div className="rounded-2xl border border-beige bg-white p-7 shadow-[0_30px_60px_-40px_rgba(35,32,28,0.4)]">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sand text-ember">
              <Lock className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <h1 className="font-semibold text-charcoal">Đăng nhập quản trị</h1>
              <p className="text-xs text-muted">Dành cho thành viên được cấp quyền</p>
            </div>
          </div>

          {session && !isAdmin && !submitting && (
            <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900" role="alert">
              Tài khoản <strong>{session.user.email}</strong> chưa được cấp quyền quản trị. Hãy nhờ người quản lý chạy
              file <code>supabase/make-admin.sql</code> cho email này.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <TextField label="Email" type="email" value={email} onChange={setEmail} autoComplete="username" required />
            <TextField
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              required
            />
            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full" size="lg" loading={submitting}>
              Đăng nhập
            </Button>
          </form>
        </div>
        <Link to="/" className="mt-6 flex items-center justify-center gap-1.5 text-sm text-muted hover:text-charcoal">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Về website LUMIN
        </Link>
      </div>
    </main>
  );
}
