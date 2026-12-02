import { UserRound } from 'lucide-react';
import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import type { TeamMember } from '../../lib/types';

const FIELDS: FieldDef[] = [
  {
    type: 'media',
    kind: 'image',
    name: 'photo',
    urlKey: 'photo_url',
    pathKey: 'photo_path',
    folder: 'team',
    label: 'Ảnh đại diện',
    aspect: 'aspect-[4/5]',
    hint: 'Ảnh được cắt theo khung dọc 4:5, nên chọn ảnh chân dung rõ mặt.',
  },
  { type: 'text', name: 'full_name', label: 'Họ và tên', required: true },
  { type: 'text', name: 'role', label: 'Vai trò trong nhóm', required: true, placeholder: 'VD: Trưởng nhóm, Thiết kế…' },
  { type: 'text', name: 'student_id', label: 'MSSV (tùy chọn)', nullable: true },
  { type: 'text', name: 'quote', label: 'Châm ngôn / câu nói yêu thích (tùy chọn)', nullable: true },
  { type: 'textarea', name: 'responsibilities', label: 'Nhiệm vụ chính', rows: 3, hint: 'Hiện trên thẻ thành viên ở trang chủ.' },
  { type: 'textarea', name: 'bio', label: 'Giới thiệu bản thân', rows: 4 },
  { type: 'textarea', name: 'contributions', label: 'Đóng góp cho dự án', rows: 4, hint: 'Hiện ở trang chi tiết thành viên.' },
  { type: 'textarea', name: 'skills', label: 'Kỹ năng & sở thích', rows: 3 },
  { type: 'email', name: 'email', label: 'Email (tùy chọn)', nullable: true },
  { type: 'url', name: 'facebook_url', label: 'Facebook (tùy chọn)', nullable: true, placeholder: 'https://facebook.com/…' },
  { type: 'url', name: 'linkedin_url', label: 'LinkedIn (tùy chọn)', nullable: true, placeholder: 'https://linkedin.com/in/…' },
  { type: 'url', name: 'github_url', label: 'GitHub (tùy chọn)', nullable: true, placeholder: 'https://github.com/…' },
];

export default function TeamAdminPage() {
  return (
    <CollectionManager<TeamMember>
      table="team_members"
      title="Thành viên nhóm"
      description="Hồ sơ từng thành viên: ảnh, vai trò, giới thiệu, đóng góp… Mỗi thành viên có trang chi tiết riêng. Ảnh khác của thành viên: thêm ở “Poster & thư viện ảnh” rồi gắn với thành viên."
      itemNoun="thành viên"
      fields={FIELDS}
      getTitle={(m) => m.full_name}
      getSubtitle={(m) => m.role}
      getThumb={(m) => m.photo_url}
      renderThumbFallback={() => <UserRound className="h-5 w-5" aria-hidden />}
    />
  );
}
