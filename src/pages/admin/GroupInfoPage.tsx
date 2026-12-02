import { KeyValueEditor } from '../../components/admin/KeyValueEditor';
import { DEFAULT_GROUP_INFO, GROUP_INFO_GROUPS } from '../../lib/defaults';

export default function GroupInfoPage() {
  return (
    <KeyValueEditor
      table="website_settings"
      title="Thông tin nhóm"
      description="Tên nhóm, logo, khẩu hiệu, giới thiệu, mục tiêu và thông tin học phần. Hiển thị ở trang “Về nhóm” và chân trang."
      groups={GROUP_INFO_GROUPS}
      defaults={DEFAULT_GROUP_INFO}
      folder="group"
    />
  );
}
