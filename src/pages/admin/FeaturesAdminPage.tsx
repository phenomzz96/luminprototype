import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import { iconFor } from '../../lib/icons';
import type { Feature } from '../../lib/types';

const FIELDS: FieldDef[] = [
  { type: 'text', name: 'title', label: 'Tên tính năng', required: true, placeholder: 'VD: Ánh sáng dịu nhẹ' },
  { type: 'icon', name: 'icon', label: 'Biểu tượng (tùy chọn)' },
  { type: 'textarea', name: 'description', label: 'Mô tả', rows: 4 },
  {
    type: 'media',
    kind: 'image',
    name: 'image',
    urlKey: 'image_url',
    pathKey: 'image_path',
    folder: 'features',
    label: 'Ảnh minh họa (tùy chọn)',
    hint: 'Ảnh ngang tỉ lệ 4:3 hiển thị đẹp nhất.',
  },
];

export default function FeaturesAdminPage() {
  return (
    <CollectionManager<Feature>
      table="product_features"
      title="Tính năng sản phẩm"
      description="Thêm, sửa, ẩn/hiện và sắp xếp các tính năng nổi bật của LUMIN."
      itemNoun="tính năng"
      fields={FIELDS}
      defaults={{ icon: 'Lightbulb' }}
      getTitle={(f) => f.title}
      getSubtitle={(f) => f.description}
      getThumb={(f) => f.image_url}
      renderThumbFallback={(f) => {
        const Icon = iconFor(f.icon);
        return <Icon className="h-5 w-5 text-amber" aria-hidden />;
      }}
    />
  );
}
