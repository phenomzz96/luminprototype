/** Chuyển lỗi kỹ thuật thành thông báo tiếng Việt dễ hiểu. */
export function friendlyError(err: unknown, fallback = 'Đã có lỗi xảy ra. Vui lòng thử lại.'): string {
  const raw =
    typeof err === 'string'
      ? err
      : err && typeof err === 'object' && 'message' in err
        ? String((err as { message: unknown }).message)
        : '';
  const msg = raw.toLowerCase();

  if (!raw) return fallback;
  if (msg.includes('invalid login credentials')) return 'Email hoặc mật khẩu không đúng.';
  if (msg.includes('email not confirmed')) return 'Email chưa được xác nhận. Hãy xác nhận email hoặc bật "Auto Confirm" khi tạo tài khoản.';
  if (msg.includes('failed to fetch') || msg.includes('networkerror') || msg.includes('network request failed'))
    return 'Không kết nối được tới máy chủ. Kiểm tra mạng và cấu hình Supabase.';
  if (msg.includes('row-level security') || msg.includes('permission denied') || msg.includes('unauthorized') || msg.includes('403'))
    return 'Bạn không có quyền thực hiện thao tác này. Tài khoản cần được cấp quyền quản trị.';
  if (msg.includes('jwt expired') || msg.includes('invalid jwt')) return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
  if (msg.includes('payload too large') || msg.includes('exceeded the maximum allowed size') || msg.includes('413'))
    return 'Tệp quá lớn so với giới hạn cho phép.';
  if (msg.includes('mime type') || msg.includes('invalid_mime_type'))
    return 'Định dạng tệp không được hỗ trợ. Nếu là tệp PDF, hãy chạy file supabase/migrations/002_group_info.sql để cho phép tải PDF.';
  if (msg.includes('team_activities') || msg.includes('team_documents') || (msg.includes('column') && msg.includes('does not exist')) || msg.includes('could not find the') )
    return 'Cơ sở dữ liệu chưa được cập nhật cho tính năng này. Hãy chạy file supabase/migrations/002_group_info.sql trong Supabase SQL Editor.';
  if (msg.includes('relation') && msg.includes('does not exist'))
    return 'Chưa tạo bảng dữ liệu. Hãy chạy file supabase/schema.sql trong Supabase SQL Editor.';
  if (msg.includes('bucket not found')) return 'Chưa tạo bucket lưu trữ. Hãy chạy file supabase/schema.sql.';
  if (msg.includes('violates check constraint')) return 'Dữ liệu chưa hợp lệ. Hãy kiểm tra lại các trường bắt buộc.';
  return raw;
}
