import { useEffect } from 'react';
import { Info, RefreshCw } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { About } from '../components/public/About';
import { Features } from '../components/public/Features';
import { Footer } from '../components/public/Footer';
import { Gallery } from '../components/public/Gallery';
import { Hero } from '../components/public/Hero';
import { Navbar } from '../components/public/Navbar';
import { Process } from '../components/public/Process';
import { Summary } from '../components/public/Summary';
import { Team } from '../components/public/Team';
import { Videos } from '../components/public/Videos';
import { Button } from '../components/ui/Button';
import { PageSpinner } from '../components/ui/Spinner';
import { ErrorState } from '../components/ui/States';

export default function HomePage() {
  const { data, loading, error, demo, reload } = useSiteData();

  useEffect(() => {
    if (data?.settings.site_name) document.title = `${data.settings.site_name} – Nguyên mẫu đèn sáng tạo`;
  }, [data?.settings.site_name]);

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

  const { content, settings } = data;
  // Ẩn mục Video khỏi menu khi chưa có video nào
  const visible = new Set(['about', 'features', 'gallery', 'process', 'team', 'summary']);
  const showVideos = data.videos.length > 0 || demo;
  if (showVideos) visible.add('videos');

  return (
    <>
      {demo && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2 bg-charcoal px-4 py-2 text-center text-xs text-cream">
          <Info className="h-4 w-4 shrink-0 text-glow" aria-hidden />
          Chế độ xem trước: chưa kết nối Supabase nên đang hiển thị nội dung mẫu. Xem README để cấu hình.
        </div>
      )}
      <Navbar siteName={settings.site_name || 'LUMIN'} visible={visible} />
      <main>
        <Hero content={content} settings={settings} />
        <About content={content} />
        <Features items={data.features} intro={content.features_intro} />
        <Gallery items={data.gallery} intro={content.gallery_intro} />
        <Process items={data.stages} intro={content.process_intro} />
        {showVideos && <Videos items={data.videos} intro={content.videos_intro} />}
        <Team items={data.team} intro={content.team_intro} />
        <Summary content={content} />
      </main>
      <Footer settings={settings} visible={visible} />
    </>
  );
}
