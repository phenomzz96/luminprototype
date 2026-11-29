-- =====================================================================
--  (TÙY CHỌN) Nội dung mẫu để website không trống khi mới cài đặt.
--  Mọi đoạn có "[Nội dung mẫu]" / "mẫu" là văn bản tạm – hãy thay trong /admin.
--  Chạy SAU schema.sql. An toàn khi chạy lại: không ghi đè nội dung đã có.
-- =====================================================================

insert into public.site_content (key, value) values
  ('hero_eyebrow',       'Dự án học phần Kỹ năng mềm'),
  ('hero_title',         'LUMIN'),
  ('hero_tagline',       'Đèn ngủ lắng nghe'),
  ('hero_intro',         '[Nội dung mẫu] LUMIN là nguyên mẫu đèn do nhóm sinh viên chúng tôi thiết kế và chế tạo. Hãy thay đoạn này bằng một câu giới thiệu ngắn gọn về sản phẩm.'),
  ('about_title',        'Một nguồn sáng biết lắng nghe'),
  ('about_what',         '[Nội dung mẫu] Mô tả ngắn LUMIN là sản phẩm gì, dành cho ai và được sử dụng trong hoàn cảnh nào.'),
  ('about_why',          '[Nội dung mẫu] Chia sẻ lý do nhóm quyết định phát triển LUMIN.'),
  ('about_inspiration',  '[Nội dung mẫu] Điều gì đã truyền cảm hứng cho hình dáng, chất liệu và ánh sáng của LUMIN?'),
  ('about_problem',      '[Nội dung mẫu] Nêu vấn đề hoặc nhu cầu thực tế mà LUMIN muốn giải quyết.'),
  ('about_concept',      '[Nội dung mẫu] Tóm tắt ý tưởng cốt lõi của sản phẩm.'),
  ('summary_results',    '[Nội dung mẫu] Mô tả nguyên mẫu hoàn thiện và những gì nhóm đã đạt được.'),
  ('summary_learned',    '[Nội dung mẫu] Những kỹ năng mềm và kiến thức nhóm rút ra trong quá trình làm dự án.'),
  ('summary_challenges', '[Nội dung mẫu] Những khó khăn nhóm gặp phải và cách vượt qua.'),
  ('summary_future',     '[Nội dung mẫu] Nếu tiếp tục phát triển, nhóm muốn cải tiến LUMIN như thế nào?')
on conflict (key) do nothing;

insert into public.website_settings (key, value) values
  ('site_name',          'LUMIN'),
  ('footer_description', 'LUMIN là nguyên mẫu đèn được phát triển bởi một nhóm sinh viên trong khuôn khổ học phần Kỹ năng mềm.'),
  ('group_name',         '[Tên nhóm – cập nhật trong Cài đặt]'),
  ('course_name',        'Kỹ năng mềm'),
  ('university_name',    '[Tên trường – cập nhật trong Cài đặt]')
on conflict (key) do nothing;

insert into public.product_features (title, description, icon, display_order)
select * from (values
  ('Tính năng mẫu 1', '[Nội dung mẫu] Mô tả một tính năng nổi bật của LUMIN.', 'Lightbulb', 0),
  ('Tính năng mẫu 2', '[Nội dung mẫu] Mô tả một tính năng khác.', 'Ear', 1),
  ('Tính năng mẫu 3', '[Nội dung mẫu] Có thể thêm ảnh minh họa cho từng tính năng.', 'Moon', 2)
) as v(title, description, icon, display_order)
where not exists (select 1 from public.product_features);

insert into public.development_stages (stage_label, title, description, display_order)
select * from (values
  ('Giai đoạn 1', 'Lên ý tưởng & brainstorm',  '[Nội dung mẫu] Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.', 0),
  ('Giai đoạn 2', 'Nghiên cứu & lập kế hoạch', '[Nội dung mẫu] Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.', 1),
  ('Giai đoạn 3', 'Thiết kế sản phẩm',         '[Nội dung mẫu] Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.', 2),
  ('Giai đoạn 4', 'Chế tạo nguyên mẫu',        '[Nội dung mẫu] Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.', 3),
  ('Giai đoạn 5', 'Thử nghiệm & cải tiến',     '[Nội dung mẫu] Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.', 4),
  ('Giai đoạn 6', 'Thuyết trình cuối kỳ',      '[Nội dung mẫu] Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.', 5)
) as v(stage_label, title, description, display_order)
where not exists (select 1 from public.development_stages);

insert into public.team_members (full_name, role, responsibilities, bio, display_order)
select * from (values
  ('Thành viên mẫu 1', 'Vai trò trong nhóm', '[Nội dung mẫu] Nhiệm vụ chính của thành viên.', '[Nội dung mẫu] Một câu giới thiệu ngắn.', 0),
  ('Thành viên mẫu 2', 'Vai trò trong nhóm', '[Nội dung mẫu] Nhiệm vụ chính của thành viên.', '[Nội dung mẫu] Một câu giới thiệu ngắn.', 1),
  ('Thành viên mẫu 3', 'Vai trò trong nhóm', '[Nội dung mẫu] Nhiệm vụ chính của thành viên.', '[Nội dung mẫu] Một câu giới thiệu ngắn.', 2),
  ('Thành viên mẫu 4', 'Vai trò trong nhóm', '[Nội dung mẫu] Nhiệm vụ chính của thành viên.', '[Nội dung mẫu] Một câu giới thiệu ngắn.', 3)
) as v(full_name, role, responsibilities, bio, display_order)
where not exists (select 1 from public.team_members);

-- Thư viện ảnh và video không có dữ liệu mẫu: hãy tải ảnh/video thật lên trong /admin.
