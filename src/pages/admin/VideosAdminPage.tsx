import { CirclePlay, Film } from 'lucide-react';
import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import { youTubeThumbnail } from '../../lib/youtube';
import type { Video } from '../../lib/types';

const isYouTube = (v: Record<string, unknown>) => v.source_type === 'youtube';
const isUpload = (v: Record<string, unknown>) => v.source_type === 'upload';

const FIELDS: FieldDef[] = [
  { type: 'text', name: 'title', label: 'Tiêu đề video', required: true },
  {
    type: 'select',
    name: 'source_type',
    label: 'Nguồn video',
    required: true,
    options: [
      { value: 'youtube', label: 'YouTube (dán link)' },
      { value: 'upload', label: 'Tải lên tệp MP4' },
    ],
  },
  {
    type: 'youtube',
    name: 'youtube_url',
    idKey: 'youtube_id',
    label: 'Link YouTube',
    required: true,
    showIf: isYouTube,
    hint: 'Hỗ trợ link youtube.com/watch?v=…, youtu.be/… và YouTube Shorts.',
  },
  {
    type: 'media',
    kind: 'video',
    name: 'video',
    urlKey: 'video_url',
    pathKey: 'video_path',
    folder: 'videos',
    label: 'Tệp video',
    required: true,
    showIf: isUpload,
    hint: 'Giới hạn 50 MB/tệp theo gói Supabase miễn phí. Video dài hơn nên đăng lên YouTube rồi dán link.',
  },
  { type: 'textarea', name: 'description', label: 'Mô tả', rows: 3 },
];

export default function VideosAdminPage() {
  return (
    <CollectionManager<Video>
      table="videos"
      title="Quản lý video"
      description="Mỗi video có thể lấy từ YouTube hoặc tải trực tiếp tệp MP4 lên kho lưu trữ."
      itemNoun="video"
      fields={FIELDS}
      defaults={{ source_type: 'youtube' }}
      getTitle={(v) => v.title}
      getSubtitle={(v) => (v.source_type === 'youtube' ? 'YouTube' : 'Video tải lên (MP4)')}
      getThumb={(v) => (v.source_type === 'youtube' && v.youtube_id ? youTubeThumbnail(v.youtube_id) : null)}
      renderThumbFallback={(v) =>
        v.source_type === 'youtube' ? <CirclePlay className="h-5 w-5" aria-hidden /> : <Film className="h-5 w-5" aria-hidden />
      }
      tip="Khi đổi một video từ “Tải lên” sang “YouTube”, tệp MP4 cũ sẽ được xóa khỏi kho lưu trữ sau khi lưu."
    />
  );
}
