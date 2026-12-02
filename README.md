# LUMIN – Website giới thiệu sản phẩm & đội ngũ

Website giới thiệu **LUMIN**, nguyên mẫu đèn do nhóm sinh viên phát triển trong học phần Kỹ năng mềm, kèm **trang quản trị** (`/admin`) để cập nhật nội dung mà không cần sửa mã nguồn.

---

## 1. Tổng quan

**Website công khai** (một trang, có menu điều hướng):

| Mục | Nội dung | Quản lý tại |
|---|---|---|
| Trang chủ (Hero) | Tên, khẩu hiệu, giới thiệu ngắn, ảnh sản phẩm, 2 nút kêu gọi | Thông tin sản phẩm · Cài đặt |
| Giới thiệu | LUMIN là gì, lý do, cảm hứng, vấn đề, ý tưởng | Thông tin sản phẩm |
| Tính năng | Thẻ tính năng (tiêu đề, mô tả, ảnh, biểu tượng) | Tính năng sản phẩm |
| Thư viện | Poster, ảnh, nguyên mẫu, phác thảo, sơ đồ, mindmap; lọc theo loại; phóng to (lightbox, phím ← → Esc) | Poster & thư viện ảnh |
| Hành trình | Dòng thời gian các giai đoạn phát triển | Hành trình phát triển |
| Video | YouTube (link thường, youtu.be, Shorts) hoặc MP4 tải lên | Quản lý video |
| Đội ngũ | Thẻ thành viên, bấm vào để xem trang chi tiết | Thành viên nhóm |
| Tổng kết | Kết quả, bài học, thử thách, hướng phát triển | Thông tin sản phẩm |
| Chân trang | Mô tả, nhóm, học phần, trường, bản quyền | Cài đặt website |

**Trang "Về nhóm"** `/nhom`: logo, tên nhóm, khẩu hiệu, giới thiệu, mục tiêu, thông tin học phần (lớp, giảng viên, trường); danh sách thành viên; hoạt động nhóm; văn bản nhóm (hợp đồng thành lập, quy tắc, kế hoạch giao tiếp: đọc trực tiếp hoặc mở tệp PDF); hình ảnh nhóm.

**Trang chi tiết thành viên** `/thanh-vien/<id>`: ảnh, vai trò, MSSV, châm ngôn, giới thiệu, nhiệm vụ, đóng góp, kỹ năng & sở thích, liên hệ, và các ảnh trong thư viện được gắn với thành viên đó.

| Yêu cầu học phần | Ở đâu trên website | Quản lý tại |
|---|---|---|
| Thông tin chung của nhóm | `/nhom` (phần đầu) + chân trang | Thông tin nhóm |
| Trang chi tiết từng thành viên | `/thanh-vien/<id>` | Thành viên nhóm |
| Hình ảnh nhóm và từng thành viên | `/nhom` (Hình ảnh nhóm) + trang thành viên | Poster & thư viện ảnh (loại *Ảnh nhóm*, *Hoạt động nhóm*, *Ảnh thành viên* + gắn thành viên) |
| Hoạt động thực hành / làm nhóm | `/nhom` (Hoạt động nhóm) | Hoạt động nhóm |
| Hợp đồng thành lập, quy tắc, kế hoạch giao tiếp | `/nhom` (Văn bản nhóm) | Văn bản nhóm |
| Logo nhóm | `/nhom` + chân trang | Thông tin nhóm |

**Trang quản trị** `/admin`: đăng nhập bằng Supabase Auth, chỉ tài khoản có trong bảng `admin_users` mới vào được. Mỗi mục hỗ trợ thêm / sửa / xóa (có xác nhận), xuất bản hoặc ẩn, sắp xếp bằng nút ↑ ↓, xem trước ảnh/video trước khi lưu, thanh tiến trình khi tải lên, thông báo thành công/lỗi bằng tiếng Việt.

> Các đoạn bắt đầu bằng **`[Nội dung mẫu]`**, “Thành viên mẫu…”, “[Tên nhóm…]” là **nội dung tạm**. Trang Tổng quan trong `/admin` đếm số đoạn mẫu còn lại để nhóm biết cần thay.

## 2. Công nghệ

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · React Router 7 · Supabase (Auth, PostgreSQL, Storage) · Lucide icons · triển khai trên Netlify.

```
src/
  components/
    public/    các mục của website công khai (Hero, Gallery, Lightbox, Team, …)
    admin/     CollectionManager, ItemForm, KeyValueEditor, …
    ui/        Button, Modal, ConfirmDialog, Field, MediaPicker, …
  context/     AuthContext (đăng nhập, quyền admin), ToastContext
  hooks/       useSiteData (tải nội dung công khai)
  lib/         supabase client, api (CRUD), storage (tải lên có tiến trình),
               youtube (tách video ID), defaults (nội dung mặc định/mẫu), types
  pages/       HomePage, NotFoundPage, admin/*
supabase/
  schema.sql     bảng, RLS, bucket Storage và chính sách bảo mật
  migrations/    các bản cập nhật cơ sở dữ liệu, chạy theo thứ tự số (002_…, 003_…)
  seed.sql       (tùy chọn) nội dung mẫu
  make-admin.sql cấp quyền quản trị cho một email
```

## 3. Cài đặt

Cần **Node.js 20.19+** (khuyến nghị 22).

```bash
git clone <url-repo> lumin-product-showcase
cd lumin-product-showcase
npm install
```

## 4. Chạy trên máy

```bash
cp .env.example .env.local   # rồi điền giá trị Supabase (mục 5)
npm run dev                  # http://localhost:5173
npm run build                # build production vào thư mục dist/
npm run preview              # xem thử bản build
npm run typecheck            # kiểm tra kiểu TypeScript (không bắt buộc khi build)
```

Nếu **chưa** có `.env.local`, website vẫn chạy ở **chế độ xem trước**: hiển thị nội dung mẫu kèm dải thông báo ở cuối trang, còn `/admin` hiển thị hướng dẫn cấu hình. Ở chế độ này **không thể đăng nhập hay lưu dữ liệu**.

## 5. Cấu hình Supabase

1. Tạo tài khoản và project mới tại <https://supabase.com> (chọn region gần Việt Nam, ví dụ Singapore).
2. Vào **Project Settings → API**, sao chép:
   - **Project URL** → `VITE_SUPABASE_URL`
   - khóa **anon / public** → `VITE_SUPABASE_ANON_KEY`
3. Dán vào `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://abcd1234.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

> ⚠️ **Không bao giờ** dùng khóa `service_role` trong website hay trên Netlify. Khóa `anon` an toàn để công khai vì mọi quyền ghi đều do Row Level Security kiểm soát.

## 6. Chạy SQL schema

1. Supabase Dashboard → **SQL Editor → New query**.
2. Dán toàn bộ nội dung `supabase/schema.sql` → **Run**. File tạo:
   - 8 bảng: `admin_users`, `site_content`, `website_settings`, `product_features`, `gallery_items`, `development_stages`, `videos`, `team_members`
   - trigger tự cập nhật `updated_at`
   - hàm `is_admin()` và toàn bộ chính sách RLS
   - bucket Storage `lumin-media` cùng chính sách của nó
3. Chạy lần lượt các file trong `supabase/migrations/` theo thứ tự số (hiện có `002_group_info.sql`: thêm hoạt động nhóm, văn bản nhóm, thông tin chi tiết thành viên, ảnh nhóm và cho phép tải PDF).
4. (Tùy chọn) chạy `supabase/seed.sql` để có sẵn nội dung mẫu.

Tất cả các file đều chạy lại được nhiều lần mà không làm mất dữ liệu.

> **Đã cài từ trước?** Khi có file mới trong `supabase/migrations/`, chỉ cần chạy file mới đó. Nếu chưa chạy, website vẫn hiển thị bình thường, nhưng các mục mới trong `/admin` sẽ báo cần cập nhật cơ sở dữ liệu.

## 7. Tạo tài khoản quản trị đầu tiên

Website **không có trang đăng ký công khai**. Quyền quản trị được cấp trực tiếp trong Supabase:

1. **Authentication → Users → Add user → Create new user**: nhập email và mật khẩu, tích **Auto Confirm User**.
2. Mở `supabase/make-admin.sql`, thay `ten-quan-tri@example.com` bằng email vừa tạo, chạy trong SQL Editor.
3. Đăng nhập tại `/admin/login`.

Lặp lại cho từng thành viên cần quyền. Tài khoản đăng nhập được nhưng không có trong `admin_users` sẽ thấy thông báo “Không có quyền quản trị” và không sửa được gì, kể cả khi gọi API trực tiếp. Nên tắt **Authentication → Sign In / Providers → Allow new users to sign up** để không ai tự tạo tài khoản được.

## 8. Storage và chính sách bảo mật

`schema.sql` đã cấu hình sẵn, không cần thao tác thêm:

| Đối tượng | Khách | Quản trị viên |
|---|---|---|
| Nội dung `published = true` | Đọc | Đọc / thêm / sửa / xóa |
| Nội dung bản nháp | Không thấy | Đọc / thêm / sửa / xóa |
| `site_content`, `website_settings` | Đọc | Ghi |
| Tệp trong bucket `lumin-media` | Xem qua URL công khai | Tải lên / thay / xóa |

- Bucket `lumin-media` công khai, giới hạn **50 MB/tệp** (giới hạn mặc định của gói Free), chỉ nhận JPG, PNG, WEBP, GIF, AVIF, MP4 và PDF.
- Website còn kiểm tra trước khi tải lên: **ảnh ≤ 10 MB**, **video MP4 ≤ 50 MB**, **tệp PDF ≤ 10 MB**, và báo lỗi rõ ràng nếu vượt. File Word cần lưu thành PDF trước khi tải lên.
- Video và ảnh lưu trong Storage; cơ sở dữ liệu chỉ lưu URL và đường dẫn tệp (không lưu Base64).
- Thay hoặc xóa ảnh/video sẽ tự xóa tệp cũ khỏi Storage.

## 9. Tải ảnh và video lên

1. Đăng nhập `/admin`.
2. **Poster & thư viện ảnh → Thêm ảnh**: chọn hoặc kéo thả ảnh, nhập tiêu đề, chọn phân loại (Poster, Ảnh sản phẩm, Nguyên mẫu, Phác thảo, Sơ đồ, Mindmap, Khác), bấm **Thêm mới**.
3. **Quản lý video → Thêm video**:
   - *YouTube*: dán link (`youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…`). Website tự nhận diện video ID và hiện bản xem trước.
   - *Tải lên MP4*: chọn tệp ≤ 50 MB và chờ thanh tiến trình hoàn tất. Video dài nên đăng YouTube rồi dán link.
4. Nút 👁 để ẩn/hiện, ↑ ↓ để sắp xếp, ✎ để sửa hoặc thay tệp, 🗑 để xóa.
5. Tải lại trang chủ để xem thay đổi.

## 10. Triển khai lên Netlify

`netlify.toml` đã cấu hình: build `npm run build`, thư mục `dist`, Node 22, và chuyển hướng SPA (`/* → /index.html`) để các đường dẫn như `/admin/gallery` không bị lỗi 404 khi tải lại.

1. <https://app.netlify.com> → **Add new site → Import an existing project → GitHub**, chọn repo.
2. Production branch: `main` (các ô build tự điền từ `netlify.toml`).
3. **Site configuration → Environment variables**, thêm `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` (giống `.env.local`).
4. **Deploy**. Mỗi lần merge vào `main`, Netlify tự deploy production; mỗi Pull Request có **Deploy Preview** riêng.
5. Supabase → **Authentication → URL Configuration**: đặt **Site URL** là địa chỉ Netlify (ví dụ `https://lumin.netlify.app`).

> Biến `VITE_*` được đưa vào lúc build: sau khi thêm hoặc sửa biến trên Netlify, cần **Trigger deploy** lại.

## Quy trình làm việc với Git

- `main` là bản ổn định đang chạy production. Không commit trực tiếp lên `main`.
- Mỗi tính năng hoặc sửa lỗi làm trên nhánh riêng (`feature/...`, `fix/...`), chạy `npm run build`, rồi mở Pull Request vào `main` để xem Deploy Preview trước khi merge.
- Sau lần `npm install` đầu tiên, hãy commit file `package-lock.json` để các lần build trên Netlify dùng đúng phiên bản thư viện.
