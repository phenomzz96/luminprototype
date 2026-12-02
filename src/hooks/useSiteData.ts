import { useCallback, useEffect, useState } from 'react';
import { fetchCollection, fetchKeyValues } from '../lib/api';
import { DEFAULT_CONTENT, DEFAULT_SETTINGS, SAMPLE_DATA } from '../lib/defaults';
import { isSupabaseConfigured } from '../lib/supabase';
import type {
  BaseRow,
  CollectionTable,
  DevelopmentStage,
  Feature,
  GalleryItem,
  SiteData,
  TeamActivity,
  TeamDocument,
  TeamMember,
  Video,
} from '../lib/types';

/** Bảng thêm ở bản cập nhật sau: nếu chưa chạy migration thì coi như rỗng, website vẫn hoạt động. */
const optional = <T extends BaseRow>(table: CollectionTable) =>
  fetchCollection<T>(table, { publishedOnly: true }).catch(() => [] as T[]);

interface State {
  data: SiteData | null;
  loading: boolean;
  error: string | null;
  /** true khi đang hiển thị dữ liệu mẫu vì chưa cấu hình Supabase */
  demo: boolean;
}

/** Tải toàn bộ nội dung đã xuất bản cho website công khai. */
export function useSiteData() {
  const [state, setState] = useState<State>(() =>
    isSupabaseConfigured
      ? { data: null, loading: true, error: null, demo: false }
      : { data: SAMPLE_DATA, loading: false, error: null, demo: true },
  );

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const [content, settings, features, gallery, stages, videos, team, activities, documents] = await Promise.all([
        fetchKeyValues('site_content'),
        fetchKeyValues('website_settings'),
        fetchCollection<Feature>('product_features', { publishedOnly: true }),
        fetchCollection<GalleryItem>('gallery_items', { publishedOnly: true }),
        fetchCollection<DevelopmentStage>('development_stages', { publishedOnly: true }),
        fetchCollection<Video>('videos', { publishedOnly: true }),
        fetchCollection<TeamMember>('team_members', { publishedOnly: true }),
        optional<TeamActivity>('team_activities'),
        optional<TeamDocument>('team_documents'),
      ]);
      setState({
        data: {
          content: { ...DEFAULT_CONTENT, ...content },
          settings: { ...DEFAULT_SETTINGS, ...settings },
          features,
          gallery,
          stages,
          videos,
          team,
          activities,
          documents,
        },
        loading: false,
        error: null,
        demo: false,
      });
    } catch (err) {
      setState({
        data: null,
        loading: false,
        error: err instanceof Error ? err.message : 'Không tải được nội dung.',
        demo: false,
      });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { ...state, reload: load };
}
