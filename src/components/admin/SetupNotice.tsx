import { Link } from 'react-router-dom';
import { Database } from 'lucide-react';
import { buttonClass } from '../ui/Button';

/** Hiển thị khi chưa cấu hình biến môi trường Supabase. */
export function SetupNotice() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-5 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-beige bg-white p-7 shadow-sm sm:p-9">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-glow/25 text-ember">
          <Database className="h-5 w-5" aria-hidden />
        </span>
        <h1 className="mt-5 text-xl font-semibold text-charcoal">Chưa kết nối Supabase</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Trang quản trị cần Supabase để đăng nhập và lưu nội dung. Hiện website chưa có biến môi trường nên
          <strong className="text-ink"> chưa thể đăng nhập hay lưu thay đổi</strong>.
        </p>
        <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink">
          <li>Tạo project tại supabase.com và chạy file <code className="rounded bg-stone-100 px-1">supabase/schema.sql</code>.</li>
          <li>
            Sao chép <code className="rounded bg-stone-100 px-1">.env.example</code> thành{' '}
            <code className="rounded bg-stone-100 px-1">.env.local</code>, điền <code>VITE_SUPABASE_URL</code> và{' '}
            <code>VITE_SUPABASE_ANON_KEY</code>.
          </li>
          <li>Trên Netlify: thêm hai biến này trong Site configuration → Environment variables rồi deploy lại.</li>
          <li>Tạo tài khoản quản trị theo hướng dẫn trong README (mục 7).</li>
        </ol>
        <Link to="/" className={buttonClass('secondary', 'md', 'mt-7')}>
          Về trang chủ
        </Link>
      </div>
    </main>
  );
}
