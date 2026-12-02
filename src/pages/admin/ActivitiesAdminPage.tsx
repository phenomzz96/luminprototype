import { CalendarDays } from 'lucide-react';
import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import type { TeamActivity } from '../../lib/types';

const FIELDS: FieldDef[] = [
  { type: 'text', name: 'title', label: 'Tên hoạt động', required: true, placeholder: 'VD: Buổi họp lên ý tưởng' },
  { type: 'text', name: 'date_label', label: 'Thời gian', placeholder: 'VD: 15/10/2026 hoặc Tuần 3' },
  { type: 'text', name: 'location', label: 'Địa điểm', placeholder: 'VD: Thư viện trường, Google Meet…' },
  { type: 'textarea', name: 'description', label: 'Mô tả hoạt động', rows: 4, hint: 'Nhóm đã làm gì, ai tham gia, kết quả ra sao.' },
  {
    type: 'media',
    kind: 'image',
    name: 'image',
    urlKey: 'image_url',
    pathKey: 'image_path',
    folder: 'activities',
    label: 'Ảnh hoạt động',
    hint: 'Muốn đăng nhiều ảnh cho một hoạt động: vào “Poster & thư viện ảnh”, chọn loại “Hoạt động nhóm”.',
  },
];

export default function ActivitiesAdminPage() {
  return (
    <CollectionManager<TeamActivity>
      table="team_activities"
      title="Hoạt động nhóm"
      description="Các buổi họp, hoạt động thực hành và làm việc nhóm. Hiển thị ở trang “Về nhóm”."
      itemNoun="hoạt động"
      fields={FIELDS}
      getTitle={(a) => a.title}
      getSubtitle={(a) => [a.date_label, a.location].filter(Boolean).join(' · ')}
      getThumb={(a) => a.image_url}
      renderThumbFallback={() => <CalendarDays className="h-5 w-5" aria-hidden />}
    />
  );
}
