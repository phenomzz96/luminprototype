-- =====================================================================
--  Cấp quyền quản trị cho một tài khoản đã tạo trong
--  Supabase Dashboard → Authentication → Users → Add user.
--
--  1. Thay địa chỉ email bên dưới bằng email của tài khoản đó.
--  2. Chạy trong SQL Editor.
--  Lặp lại cho từng thành viên cần quyền quản trị.
-- =====================================================================

insert into public.admin_users (user_id, email)
select id, email
from auth.users
where lower(email) = lower('ten-quan-tri@example.com')   -- ← SỬA EMAIL NÀY
on conflict (user_id) do nothing;

-- Kiểm tra danh sách quản trị viên hiện tại:
select a.email, a.created_at from public.admin_users a order by a.created_at;

-- Thu hồi quyền (bỏ dấu -- ở dòng dưới và sửa email):
-- delete from public.admin_users where lower(email) = lower('ten-quan-tri@example.com');
