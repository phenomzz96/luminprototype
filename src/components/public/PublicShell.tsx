import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Info, RefreshCw } from 'lucide-react';
import { useSiteData } from '../../hooks/useSiteData';
import type { SiteData } from '../../lib/types';
import { Button } from '../ui/Button';
import { PageSpinner } from '../ui/Spinner';
import { ErrorState } from '../ui/States';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

/** Đến từ trang khác bằng link dạng /#team hoặc /nhom#members: cuộn tới mục đó khi nội dung đã hiển thị. */
function ScrollToHash() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 60);
    return () => window.clearTimeout(t);
  }, [hash, pathname]);
  return null;
}

/** Khung chung của các trang công khai: tải dữ liệu, thanh menu, chân trang, thông báo chế độ xem trước. */
export function PublicShell({
  page,
  title,
  children,
}: {
  page: 'home' | 'group' | 'other';
  /** Tiêu đề tab trình duyệt (tùy theo dữ liệu) */
  title?: (data: SiteData) => string;
  children: (data: SiteData, ctx: { demo: boolean; visible: Set<string> }) => ReactNode;
}) {
  const { data, loading, error, demo, reload } = useSiteData();

  useEffect(() => {
    if (!data) return;
    document.title = title ? title(data) : `${data.settings.site_name || 'LUMIN'} – Nguyên mẫu đèn sáng tạo`;
  }, [data, title]);

  if (loading) return <PageSpinner label="Đang tải nội dung LUMIN…" />;

  if (error || !data) {
    return (
      <div className="container-page flex min-h-screen items-center justify-center py-20">
        <ErrorState
          message={`Không tải được nội dung website. ${error ?? ''}`}
          action={
            <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" />} onClick={reload}>
              Thử lại
            </Button>
          }
        />
      </div>
    );
  }

  // Ẩn mục Video khỏi menu khi chưa có video nào
  const visible = new Set(['about', 'features', 'gallery', 'process', 'team', 'summary']);
  if (data.videos.length > 0 || demo) visible.add('videos');
  const siteName = data.settings.site_name || 'LUMIN';

  return (
    <>
      {demo && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2 bg-charcoal px-4 py-2 text-center text-xs text-cream">
          <Info className="h-4 w-4 shrink-0 text-glow" aria-hidden />
          Chế độ xem trước: chưa kết nối Supabase nên đang hiển thị nội dung mẫu. Xem README để cấu hình.
        </div>
      )}
      <ScrollToHash />
      <Navbar siteName={siteName} visible={visible} page={page} />
      {children(data, { demo, visible })}
      <Footer settings={data.settings} visible={visible} onHome={page === 'home'} />
    </>
  );
}
