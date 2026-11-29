import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import type { DevelopmentStage } from '../../lib/types';

const FIELDS: FieldDef[] = [
  { type: 'text', name: 'title', label: 'Tên giai đoạn', required: true, placeholder: 'VD: Lên ý tưởng & brainstorm' },
  { type: 'text', name: 'stage_label', label: 'Nhãn thời gian (tùy chọn)', placeholder: 'VD: Tuần 1–2 hoặc Giai đoạn 1' },
  { type: 'textarea', name: 'description', label: 'Mô tả', rows: 4 },
  {
    type: 'media',
    kind: 'image',
    name: 'image',
    urlKey: 'image_url',
    pathKey: 'image_path',
    folder: 'process',
    label: 'Ảnh minh họa (tùy chọn)',
    aspect: 'aspect-video',
  },
];

export default function ProcessAdminPage() {
  return (
    <CollectionManager<DevelopmentStage>
      table="development_stages"
      title="Hành trình phát triển"
      description="Các giai đoạn hiển thị theo thứ tự trên dòng thời gian. Dùng mũi tên để sắp xếp."
      itemNoun="giai đoạn"
      fields={FIELDS}
      getTitle={(s) => s.title}
      getSubtitle={(s) => s.stage_label}
      getThumb={(s) => s.image_url}
    />
  );
}
