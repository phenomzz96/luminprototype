import { KeyValueEditor } from '../../components/admin/KeyValueEditor';
import { CONTENT_GROUPS, DEFAULT_CONTENT } from '../../lib/defaults';

export default function ProductInfoPage() {
  return (
    <KeyValueEditor
      table="site_content"
      title="Thông tin sản phẩm"
      description="Chỉnh sửa nội dung phần Trang chủ, Giới thiệu LUMIN, Tổng kết dự án và lời dẫn của từng mục. Để trống một ô nếu muốn ẩn đoạn đó."
      groups={CONTENT_GROUPS}
      defaults={DEFAULT_CONTENT}
      folder="content"
    />
  );
}
