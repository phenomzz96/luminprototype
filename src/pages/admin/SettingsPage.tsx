import { KeyValueEditor } from '../../components/admin/KeyValueEditor';
import { DEFAULT_SETTINGS, SETTINGS_GROUPS } from '../../lib/defaults';

export default function SettingsPage() {
  return (
    <KeyValueEditor
      table="website_settings"
      title="Cài đặt website"
      description="Tên thương hiệu, nhãn nút, thông tin nhóm/học phần và nội dung chân trang."
      groups={SETTINGS_GROUPS}
      defaults={DEFAULT_SETTINGS}
      folder="settings"
    />
  );
}
