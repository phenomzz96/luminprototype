-- =====================================================================
--  Bản cập nhật 002 – Thông tin nhóm
--  Thêm: hoạt động nhóm, văn bản nhóm (hợp đồng thành lập, quy tắc,
--  kế hoạch giao tiếp), thông tin chi tiết thành viên, ảnh nhóm,
--  ảnh gắn với từng thành viên, cho phép tải tệp PDF.
--
--  Chạy SAU schema.sql, trong Supabase → SQL Editor → New query → Run.
--  Chạy lại nhiều lần cũng an toàn, không mất dữ liệu.
-- =====================================================================

-- 1. Thông tin chi tiết thành viên ---------------------------------
alter table public.team_members add column if not exists student_id    text;
alter table public.team_members add column if not exists quote         text;
alter table public.team_members add column if not exists skills        text not null default '';
alter table public.team_members add column if not exists contributions text not null default '';

-- 2. Thư viện ảnh: thêm loại "Ảnh nhóm", "Hoạt động nhóm", và gắn ảnh với thành viên
alter table public.gallery_items drop constraint if exists gallery_items_category_check;
alter table public.gallery_items add constraint gallery_items_category_check
  check (category in ('poster','photo','prototype','sketch','diagram','mindmap','group','activity','member','other'));

alter table public.gallery_items
  add column if not exists member_id uuid references public.team_members (id) on delete set null;
create index if not exists gallery_items_member_id_idx on public.gallery_items (member_id);

-- 3. Hoạt động nhóm --------------------------------------------------
create table if not exists public.team_activities (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  date_label    text not null default '',
  location      text not null default '',
  description   text not null default '',
  image_url     text,
  image_path    text,
  display_order integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- 4. Văn bản nhóm (hợp đồng thành lập, quy tắc, kế hoạch giao tiếp…) --
create table if not exists public.team_documents (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  doc_type      text not null default 'other'
                check (doc_type in ('charter','rules','communication','plan','other')),
  summary       text not null default '',
  content       text not null default '',
  file_url      text,
  file_path     text,
  display_order integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- 5. Trigger updated_at + RLS cho 2 bảng mới (giống các bảng khác) ---
do $$
declare t text;
begin
  foreach t in array array['team_activities','team_documents'] loop
    execute format('drop trigger if exists %I_updated_at on public.%I', t, t);
    execute format(
      'create trigger %I_updated_at before update on public.%I
         for each row execute function public.set_updated_at()', t, t);

    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists "%s_read" on public.%I', t, t);
    execute format(
      'create policy "%s_read" on public.%I for select
         using (published or public.is_admin())', t, t);

    execute format('drop policy if exists "%s_admin_insert" on public.%I', t, t);
    execute format(
      'create policy "%s_admin_insert" on public.%I for insert to authenticated
         with check (public.is_admin())', t, t);

    execute format('drop policy if exists "%s_admin_update" on public.%I', t, t);
    execute format(
      'create policy "%s_admin_update" on public.%I for update to authenticated
         using (public.is_admin()) with check (public.is_admin())', t, t);

    execute format('drop policy if exists "%s_admin_delete" on public.%I', t, t);
    execute format(
      'create policy "%s_admin_delete" on public.%I for delete to authenticated
         using (public.is_admin())', t, t);
  end loop;
end $$;

grant select on public.team_activities, public.team_documents to anon, authenticated;
grant insert, update, delete on public.team_activities, public.team_documents to authenticated;

-- 6. Cho phép tải tệp PDF (văn bản nhóm) ----------------------------
update storage.buckets
   set allowed_mime_types = array[
     'image/jpeg','image/png','image/webp','image/gif','image/avif','video/mp4','application/pdf'
   ]
 where id = 'lumin-media';

-- 7. Tạo sẵn 3 văn bản nhóm ở dạng BẢN NHÁP (chưa hiện trên web) để nhóm điền
insert into public.team_documents (title, doc_type, summary, content, display_order, published)
select * from (values
  ('Hợp đồng thành lập nhóm', 'charter',
   '[Nội dung mẫu] Tóm tắt ngắn: mục tiêu, cam kết và các thành viên ký tên.',
   '[Nội dung mẫu] Ghi nội dung hợp đồng thành lập nhóm tại đây, hoặc tải tệp PDF bản ký tên.', 0, false),
  ('Quy tắc làm việc nhóm', 'rules',
   '[Nội dung mẫu] Tóm tắt các quy tắc chính của nhóm.',
   '[Nội dung mẫu] Liệt kê quy tắc: giờ giấc, deadline, cách xử lý khi trễ hạn, cách ra quyết định…', 1, false),
  ('Kế hoạch giao tiếp nhóm', 'communication',
   '[Nội dung mẫu] Nhóm trao đổi qua kênh nào, họp khi nào.',
   '[Nội dung mẫu] Kênh liên lạc (Zalo, Messenger, Google Meet…), lịch họp định kỳ, thời gian phản hồi tin nhắn…', 2, false)
) as v(title, doc_type, summary, content, display_order, published)
where not exists (select 1 from public.team_documents);
