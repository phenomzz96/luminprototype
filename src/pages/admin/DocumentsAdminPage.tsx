import { FileText } from 'lucide-react';
import { CollectionManager } from '../../components/admin/CollectionManager';
import type { FieldDef } from '../../components/admin/fields';
import { DOCUMENT_TYPES, documentTypeLabel } from '../../lib/defaults';
import type { TeamDocument } from '../../lib/types';

const FIELDS: FieldDef[] = [
  { type: 'text', name: 'title', label: 'Tên văn bản', required: true, placeholder: 'VD: Hợp đồng thành lập nhóm' },
  { type: 'select', name: 'doc_type', label: 'Loại văn bản', required: true, options: DOCUMENT_TYPES },
  { type: 'textarea', name: 'summary', label: 'Tóm tắt ngắn', rows: 2, hint: 'Hiển thị trên thẻ văn bản.' },
  {
    type: 'textarea',
    name: 'content',
    label: 'Nội dung đầy đủ',
    rows: 10,
    hint: 'Khách bấm “Đọc nội dung” để xem. Có thể để trống nếu chỉ tải tệp PDF.',
  },
  {
    type: 'media',
    kind: 'document',
    name: 'file',
    urlKey: 'file_url',
    pathKey: 'file_path',
    folder: 'documents',
    label: 'Tệp đính kèm (PDF hoặc ảnh chụp)',
    hint: 'VD: bản hợp đồng có chữ ký. File Word: lưu thành PDF rồi tải lên.',
  },
];

export default function DocumentsAdminPage() {
  return (
    <CollectionManager<TeamDocument>
      table="team_documents"
      title="Văn bản nhóm"
      description="Hợp đồng thành lập nhóm, quy tắc nhóm, kế hoạch giao tiếp… Nhập nội dung trực tiếp hoặc tải tệp PDF."
      itemNoun="văn bản"
      fields={FIELDS}
      defaults={{ doc_type: 'charter' }}
      getTitle={(d) => d.title}
      getSubtitle={(d) => documentTypeLabel(d.doc_type) + (d.file_url ? ' · có tệp đính kèm' : '')}
      getThumb={() => null}
      renderThumbFallback={() => <FileText className="h-5 w-5" aria-hidden />}
      tip="Bản nháp (đang ẩn) sẽ không hiện trên website. Điền xong nội dung thật thì bấm biểu tượng 👁 để xuất bản."
    />
  );
}
