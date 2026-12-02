import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import { GALLERY_CATEGORIES, categoryLabel } from '../../lib/defaults';
import type { GalleryItem } from '../../lib/types';

const FIELDS: FieldDef[] = [
  {
    type: 'media',
    kind: 'image',
    name: 'image',
    urlKey: 'image_url',
    pathKey: 'image_path',
    folder: 'gallery',
    label: 'Hình ảnh',
    required: true,
    hint: 'Ảnh sẽ được giữ nguyên tỉ lệ trong thư viện dạng masonry.',
  },
  { type: 'text', name: 'title', label: 'Tiêu đề', required: true, placeholder: 'VD: Poster chính thức' },
  { type: 'select', name: 'category', label: 'Phân loại', required: true, options: GALLERY_CATEGORIES },
  {
    type: 'member',
    name: 'member_id',
    label: 'Gắn với thành viên (tùy chọn)',
    hint: 'Ảnh được gắn sẽ hiện trên trang chi tiết của thành viên đó.',
  },
  { type: 'textarea', name: 'description', label: 'Mô tả', rows: 3 },
];

export default function GalleryAdminPage() {
  return (
    <CollectionManager<GalleryItem>
      table="gallery_items"
      title="Poster & thư viện ảnh"
      description="Tải lên poster, ảnh sản phẩm, nguyên mẫu, phác thảo, sơ đồ, mindmap… Thay đổi sẽ hiện ngay trên website sau khi lưu."
      itemNoun="ảnh"
      fields={FIELDS}
      defaults={{ category: 'poster' }}
      getTitle={(g) => g.title}
      getSubtitle={(g) => categoryLabel(g.category)}
      getThumb={(g) => g.image_url}
      filter={{ label: 'Phân loại', getValue: (g) => g.category, options: GALLERY_CATEGORIES }}
    />
  );
}
