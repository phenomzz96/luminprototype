-- =====================================================================
--  LUMIN – Product Showcase · Supabase schema
--  Chạy toàn bộ file này trong Supabase Dashboard → SQL Editor → New query.
--  File có thể chạy lại nhiều lần mà không làm mất dữ liệu (idempotent).
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. QUẢN TRỊ VIÊN
--    Chỉ những tài khoản có trong bảng này mới được sửa nội dung.
--    Không có chính sách INSERT → không ai tự thêm mình qua API được;
--    chỉ có thể thêm bằng SQL Editor (xem supabase/make-admin.sql).
-- ---------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Tự cập nhật cột updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 2. NỘI DUNG DẠNG KHÓA – GIÁ TRỊ (văn bản các mục & cài đặt website)
-- ---------------------------------------------------------------------
create table if not exists public.site_content (
  key        text primary key,
  value      text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.website_settings (
  key        text primary key,
  value      text not null default '',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. CÁC BẢNG NỘI DUNG CÓ THỨ TỰ & TRẠNG THÁI XUẤT BẢN
-- ---------------------------------------------------------------------
create table if not exists public.product_features (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text not null default '',
  icon          text,
  image_url     text,
  image_path    text,
  display_order integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text not null default '',
  category      text not null default 'photo'
                check (category in ('poster','photo','prototype','sketch','diagram','mindmap','other')),
  image_url     text not null,
  image_path    text,
  display_order integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.development_stages (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  stage_label   text not null default '',
  description   text not null default '',
  image_url     text,
  image_path    text,
  display_order integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.videos (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text not null default '',
  source_type   text not null check (source_type in ('youtube','upload')),
  youtube_url   text,
  youtube_id    text,
  video_url     text,
  video_path    text,
  display_order integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint videos_source_ok check (
    (source_type = 'youtube' and youtube_id is not null and youtube_id <> '')
    or (source_type = 'upload' and video_url is not null and video_url <> '')
  )
);

create table if not exists public.team_members (
  id               uuid primary key default gen_random_uuid(),
  full_name        text not null,
  role             text not null default '',
  responsibilities text not null default '',
  bio              text not null default '',
  photo_url        text,
  photo_path       text,
  email            text,
  facebook_url     text,
  linkedin_url     text,
  github_url       text,
  display_order    integer not null default 0,
  published        boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- Trigger updated_at cho mọi bảng nội dung
do $$
declare t text;
begin
  foreach t in array array[
    'site_content','website_settings','product_features','gallery_items',
    'development_stages','videos','team_members'
  ] loop
    execute format('drop trigger if exists %I_updated_at on public.%I', t, t);
    execute format(
      'create trigger %I_updated_at before update on public.%I
         for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- 4. ROW LEVEL SECURITY
--    • Khách: chỉ đọc nội dung đã xuất bản (published = true).
--    • Quản trị viên (có trong admin_users): đọc tất cả, thêm/sửa/xóa.
-- ---------------------------------------------------------------------
alter table public.admin_users enable row level security;

drop policy if exists "admin_users_read_self" on public.admin_users;
create policy "admin_users_read_self" on public.admin_users
  for select to authenticated
  using (user_id = auth.uid());

-- Bảng có cột published
do $$
declare t text;
begin
  foreach t in array array[
    'product_features','gallery_items','development_stages','videos','team_members'
  ] loop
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

-- Bảng khóa – giá trị: ai cũng đọc được, chỉ admin được ghi
do $$
declare t text;
begin
  foreach t in array array['site_content','website_settings'] loop
    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists "%s_read" on public.%I', t, t);
    execute format('create policy "%s_read" on public.%I for select using (true)', t, t);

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

-- Quyền truy cập qua Data API (RLS ở trên vẫn quyết định dòng nào được phép)
grant usage on schema public to anon, authenticated;
grant select on
  public.site_content, public.website_settings, public.product_features,
  public.gallery_items, public.development_stages, public.videos, public.team_members
  to anon, authenticated;
grant insert, update, delete on
  public.site_content, public.website_settings, public.product_features,
  public.gallery_items, public.development_stages, public.videos, public.team_members
  to authenticated;
grant select on public.admin_users to authenticated;

-- ---------------------------------------------------------------------
-- 5. STORAGE – bucket "lumin-media" cho ảnh và video
--    • Bucket public: khách xem ảnh/video qua URL công khai.
--    • Giới hạn 50 MB/tệp (giới hạn mặc định của gói Supabase Free).
--    • Chỉ admin được tải lên / thay thế / xóa.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'lumin-media', 'lumin-media', true, 52428800,
  array['image/jpeg','image/png','image/webp','image/gif','image/avif','video/mp4']
)
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "lumin_media_admin_select" on storage.objects;
create policy "lumin_media_admin_select" on storage.objects
  for select to authenticated
  using (bucket_id = 'lumin-media' and public.is_admin());

drop policy if exists "lumin_media_admin_insert" on storage.objects;
create policy "lumin_media_admin_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'lumin-media' and public.is_admin());

drop policy if exists "lumin_media_admin_update" on storage.objects;
create policy "lumin_media_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'lumin-media' and public.is_admin())
  with check (bucket_id = 'lumin-media' and public.is_admin());

drop policy if exists "lumin_media_admin_delete" on storage.objects;
create policy "lumin_media_admin_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'lumin-media' and public.is_admin());
