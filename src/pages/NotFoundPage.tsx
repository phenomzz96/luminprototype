import { Link } from 'react-router-dom';
import { buttonClass } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">Lỗi 404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-charcoal">Không tìm thấy trang</h1>
      <p className="mt-3 max-w-md text-muted">Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi.</p>
      <Link to="/" className={buttonClass('primary', 'md', 'mt-8')}>
        Về trang chủ LUMIN
      </Link>
    </main>
  );
}
