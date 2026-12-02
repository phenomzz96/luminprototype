import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  FileText,
  Images,
  ListOrdered,
  Presentation,
  RefreshCw,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { PageHeader } from '../../components/admin/PageHeader';
import { Button } from '../../components/ui/Button';
import { PageSpinner } from '../../components/ui/Spinner';
import { ErrorState } from '../../components/ui/States';
import { fetchCollection, fetchKeyValues } from '../../lib/api';
import { DEFAULT_CONTENT, isSampleText } from '../../lib/defaults';
import { friendlyError } from '../../lib/errors';
import type { BaseRow, GalleryItem } from '../../lib/types';

interface Stats {
  gallery: GalleryItem[];
  features: BaseRow[];
  stages: BaseRow[];
  videos: BaseRow[];
  team: BaseRow[];
  activities: BaseRow[];
  documents: BaseRow[];
  sampleTexts: number;
}

const pub = (list: BaseRow[]) => list.filter((i) => i.published).length;

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setStats(null);
    try {
      const [gallery, features, stages, videos, team, content, activities, documents] = await Promise.all([
        fetchCollection<GalleryItem>('gallery_items'),
        fetchCollection('product_features'),
        fetchCollection('development_stages'),
        fetchCollection('videos'),
        fetchCollection('team_members'),
        fetchKeyValues('site_content'),
        fetchCollection('team_activities').catch(() => []),
        fetchCollection('team_documents').catch(() => []),
      ]);
      const merged = { ...DEFAULT_CONTENT, ...content };
      const sampleTexts = Object.values(merged).filter(isSampleText).length;
      setStats({ gallery, features, stages, videos, team, activities, documents, sampleTexts });
    } catch (err) {
      setError(friendlyError(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (error)
    return (
      <>
        <PageHeader title="Tổng quan" />
        <ErrorState
          message={error}
          action={
            <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" />} onClick={load}>
              Tải lại
            </Button>
          }
        />
      </>
    );
  if (!stats) return <PageSpinner />;

  const posters = stats.gallery.filter((g) => g.category === 'poster');
  const images = stats.gallery.filter((g) => g.category !== 'poster');
  const all: BaseRow[] = [
    ...stats.gallery,
    ...stats.features,
    ...stats.stages,
    ...stats.videos,
    ...stats.team,
    ...stats.activities,
    ...stats.documents,
  ];
  const publishedAll = pub(all);

  const cards = [
    { label: 'Ảnh thư viện', hint: 'không tính poster', list: images, icon: Images, to: '/admin/gallery' },
    { label: 'Poster', list: posters, icon: Presentation, to: '/admin/gallery' },
    { label: 'Video', list: stats.videos, icon: Video, to: '/admin/videos' },
    { label: 'Thành viên', list: stats.team, icon: Users, to: '/admin/team' },
    { label: 'Tính năng', list: stats.features, icon: Sparkles, to: '/admin/features' },
    { label: 'Giai đoạn phát triển', list: stats.stages, icon: ListOrdered, to: '/admin/process' },
    { label: 'Hoạt động nhóm', list: stats.activities, icon: CalendarDays, to: '/admin/activities' },
    { label: 'Văn bản nhóm', list: stats.documents, icon: ClipboardList, to: '/admin/documents' },
  ];

  return (
    <div>
      <PageHeader title="Tổng quan" description="Tình trạng nội dung trên website LUMIN." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-charcoal p-5 text-cream sm:col-span-1">
          <p className="text-xs tracking-wide text-stone-400 uppercase">Tổng số mục nội dung</p>
          <p className="mt-2 text-4xl font-semibold tabular-nums">{all.length}</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs tracking-wide text-emerald-700 uppercase">Đã xuất bản</p>
          <p className="mt-2 text-4xl font-semibold text-emerald-800 tabular-nums">{publishedAll}</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-xs tracking-wide text-amber-700 uppercase">Bản nháp (đang ẩn)</p>
          <p className="mt-2 text-4xl font-semibold text-amber-800 tabular-nums">{all.length - publishedAll}</p>
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ label, hint, list, icon: Icon, to }) => (
          <li key={label}>
            <Link
              to={to}
              className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-stone-300 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand text-ember">
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <ArrowRight className="h-4 w-4 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-charcoal" aria-hidden />
              </div>
              <p className="mt-4 text-3xl font-semibold text-charcoal tabular-nums">{list.length}</p>
              <p className="text-sm font-medium text-ink">
                {label} {hint && <span className="font-normal text-muted">({hint})</span>}
              </p>
              <p className="mt-2 text-xs text-muted">
                <span className="text-emerald-700">{pub(list)} xuất bản</span> · {list.length - pub(list)} nháp
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {stats.sampleTexts > 0 && (
        <Link
          to="/admin/product"
          className="mt-6 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900 hover:bg-amber-50"
        >
          <FileText className="h-5 w-5 shrink-0" aria-hidden />
          <span className="flex-1">
            Còn <strong>{stats.sampleTexts}</strong> đoạn văn đang là nội dung mẫu. Hãy cập nhật trong “Thông tin sản phẩm”.
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
