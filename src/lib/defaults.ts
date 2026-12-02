import type {
  DevelopmentStage,
  DocumentType,
  TeamActivity,
  TeamDocument,
  Feature,
  GalleryCategory,
  GalleryItem,
  KeyValueMap,
  SiteData,
  TeamMember,
  Video,
} from './types';

/**
 * Mọi đoạn bắt đầu bằng "[Nội dung mẫu]" là văn bản tạm thời.
 * Hãy thay bằng thông tin thật trong trang quản trị (/admin).
 */
export const SAMPLE_PREFIX = '[Nội dung mẫu]';

export const GALLERY_CATEGORIES: Array<{ value: GalleryCategory; label: string }> = [
  { value: 'poster', label: 'Poster' },
  { value: 'photo', label: 'Ảnh sản phẩm' },
  { value: 'prototype', label: 'Nguyên mẫu' },
  { value: 'sketch', label: 'Phác thảo' },
  { value: 'diagram', label: 'Sơ đồ' },
  { value: 'mindmap', label: 'Mindmap' },
  { value: 'group', label: 'Ảnh nhóm' },
  { value: 'activity', label: 'Hoạt động nhóm' },
  { value: 'member', label: 'Ảnh thành viên' },
  { value: 'other', label: 'Khác' },
];

/** Các loại ảnh thuộc về nhóm (hiện ở trang "Về nhóm"). */
export const GROUP_PHOTO_CATEGORIES: GalleryCategory[] = ['group', 'activity', 'member'];

export const DOCUMENT_TYPES: Array<{ value: DocumentType; label: string }> = [
  { value: 'charter', label: 'Hợp đồng thành lập nhóm' },
  { value: 'rules', label: 'Quy tắc nhóm' },
  { value: 'communication', label: 'Kế hoạch giao tiếp' },
  { value: 'plan', label: 'Kế hoạch làm việc' },
  { value: 'other', label: 'Văn bản khác' },
];

export const documentTypeLabel = (t: string) =>
  DOCUMENT_TYPES.find((x) => x.value === t)?.label ?? 'Văn bản khác';

export const categoryLabel = (c: string) =>
  GALLERY_CATEGORIES.find((x) => x.value === c)?.label ?? 'Khác';

// ---------------------------------------------------------------------
// Định nghĩa các trường văn bản (dùng cho cả trang quản trị và giá trị mặc định)
// ---------------------------------------------------------------------
export interface KeyField {
  key: string;
  label: string;
  multiline?: boolean;
  hint?: string;
  image?: boolean; // trường ảnh: lưu <key>_url và <key>_path
  defaultValue: string;
}

export interface KeyFieldGroup {
  id: string;
  title: string;
  description?: string;
  fields: KeyField[];
}

export const CONTENT_GROUPS: KeyFieldGroup[] = [
  {
    id: 'hero',
    title: 'Trang chủ (Hero)',
    description: 'Phần đầu tiên khách nhìn thấy khi mở website.',
    fields: [
      { key: 'hero_eyebrow', label: 'Dòng giới thiệu nhỏ', defaultValue: 'Dự án học phần Kỹ năng mềm' },
      { key: 'hero_title', label: 'Tên hiển thị lớn', defaultValue: 'LUMIN' },
      { key: 'hero_tagline', label: 'Khẩu hiệu (tagline)', defaultValue: 'Đèn ngủ lắng nghe' },
      {
        key: 'hero_intro',
        label: 'Đoạn giới thiệu ngắn',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} LUMIN là nguyên mẫu đèn do nhóm sinh viên chúng tôi thiết kế và chế tạo. Hãy thay đoạn này bằng một câu giới thiệu ngắn gọn về sản phẩm.`,
      },
      { key: 'hero_image', label: 'Ảnh sản phẩm chính', image: true, hint: 'Nên dùng ảnh dọc hoặc vuông, nền sạch.', defaultValue: '' },
    ],
  },
  {
    id: 'about',
    title: 'Giới thiệu LUMIN',
    fields: [
      { key: 'about_title', label: 'Tiêu đề mục', defaultValue: 'Một nguồn sáng biết lắng nghe' },
      {
        key: 'about_what',
        label: 'LUMIN là gì?',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Mô tả ngắn LUMIN là sản phẩm gì, dành cho ai và được sử dụng trong hoàn cảnh nào.`,
      },
      {
        key: 'about_why',
        label: 'Vì sao nhóm chọn làm sản phẩm này?',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Chia sẻ lý do nhóm quyết định phát triển LUMIN.`,
      },
      {
        key: 'about_inspiration',
        label: 'Cảm hứng thiết kế',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Điều gì đã truyền cảm hứng cho hình dáng, chất liệu và ánh sáng của LUMIN?`,
      },
      {
        key: 'about_problem',
        label: 'Vấn đề / nhu cầu sản phẩm hướng tới',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Nêu vấn đề hoặc nhu cầu thực tế mà LUMIN muốn giải quyết.`,
      },
      {
        key: 'about_concept',
        label: 'Ý tưởng & khái niệm chính',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Tóm tắt ý tưởng cốt lõi của sản phẩm.`,
      },
      { key: 'about_image', label: 'Ảnh minh họa mục Giới thiệu', image: true, defaultValue: '' },
    ],
  },
  {
    id: 'summary',
    title: 'Tổng kết dự án',
    fields: [
      {
        key: 'summary_results',
        label: 'Kết quả nguyên mẫu cuối cùng',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Mô tả nguyên mẫu hoàn thiện và những gì nhóm đã đạt được.`,
      },
      {
        key: 'summary_learned',
        label: 'Nhóm đã học được gì?',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Những kỹ năng mềm và kiến thức nhóm rút ra trong quá trình làm dự án.`,
      },
      {
        key: 'summary_challenges',
        label: 'Thử thách & cách giải quyết',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Những khó khăn nhóm gặp phải và cách vượt qua.`,
      },
      {
        key: 'summary_future',
        label: 'Hướng phát triển tiếp theo',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Nếu tiếp tục phát triển, nhóm muốn cải tiến LUMIN như thế nào?`,
      },
    ],
  },
  {
    id: 'sections',
    title: 'Lời dẫn các mục',
    description: 'Câu mô tả ngắn hiển thị dưới tiêu đề mỗi mục.',
    fields: [
      { key: 'features_intro', label: 'Mục Tính năng', multiline: true, defaultValue: 'Những điểm nổi bật làm nên trải nghiệm LUMIN.' },
      { key: 'gallery_intro', label: 'Mục Thư viện', multiline: true, defaultValue: 'Poster, hình ảnh nguyên mẫu, bản phác thảo và tư liệu trong suốt hành trình.' },
      { key: 'process_intro', label: 'Mục Hành trình phát triển', multiline: true, defaultValue: 'Từ ý tưởng đầu tiên đến buổi thuyết trình cuối cùng.' },
      { key: 'videos_intro', label: 'Mục Video', multiline: true, defaultValue: 'Xem LUMIN hoạt động và những khoảnh khắc làm việc của nhóm.' },
      { key: 'team_intro', label: 'Mục Đội ngũ', multiline: true, defaultValue: 'Những người đứng sau LUMIN.' },
      { key: 'summary_intro', label: 'Mục Tổng kết', multiline: true, defaultValue: 'Nhìn lại những gì nhóm đã làm được.' },
    ],
  },
];

export const SETTINGS_GROUPS: KeyFieldGroup[] = [
  {
    id: 'brand',
    title: 'Thương hiệu',
    fields: [
      { key: 'site_name', label: 'Tên website / logo chữ', defaultValue: 'LUMIN' },
      { key: 'cta_primary_label', label: 'Nút chính ở trang chủ', defaultValue: 'Khám phá sản phẩm' },
      { key: 'cta_secondary_label', label: 'Nút phụ ở trang chủ', defaultValue: 'Gặp gỡ đội ngũ' },
    ],
  },
  {
    id: 'footer',
    title: 'Chân trang & thông tin dự án',
    fields: [
      {
        key: 'footer_description',
        label: 'Mô tả ngắn ở chân trang',
        multiline: true,
        defaultValue: 'LUMIN là nguyên mẫu đèn được phát triển bởi một nhóm sinh viên trong khuôn khổ học phần Kỹ năng mềm.',
      },
      { key: 'contact_email', label: 'Email liên hệ (tùy chọn)', defaultValue: '' },
      { key: 'copyright_text', label: 'Dòng bản quyền', defaultValue: `© ${new Date().getFullYear()} Nhóm LUMIN. Dự án học tập phi thương mại.` },
    ],
  },
];

/** Thông tin chung của nhóm – lưu chung bảng website_settings, sửa ở mục "Thông tin nhóm". */
export const GROUP_INFO_GROUPS: KeyFieldGroup[] = [
  {
    id: 'identity',
    title: 'Nhận diện nhóm',
    fields: [
      { key: 'group_name', label: 'Tên nhóm', defaultValue: '[Tên nhóm – cập nhật trong Thông tin nhóm]' },
      { key: 'group_slogan', label: 'Khẩu hiệu nhóm', defaultValue: '' },
      {
        key: 'group_logo',
        label: 'Logo nhóm',
        image: true,
        hint: 'Nên dùng ảnh vuông, nền trong suốt (PNG) hoặc nền trắng.',
        defaultValue: '',
      },
    ],
  },
  {
    id: 'about-group',
    title: 'Giới thiệu nhóm',
    fields: [
      {
        key: 'group_intro',
        label: 'Giới thiệu chung về nhóm',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Nhóm gồm những ai, hình thành như thế nào và cùng nhau thực hiện dự án LUMIN ra sao.`,
      },
      {
        key: 'group_goals',
        label: 'Mục tiêu của nhóm',
        multiline: true,
        defaultValue: `${SAMPLE_PREFIX} Nhóm đặt ra những mục tiêu gì cho học phần này?`,
      },
      {
        key: 'group_values',
        label: 'Giá trị / tinh thần làm việc',
        multiline: true,
        hint: 'Có thể bỏ trống nếu không cần.',
        defaultValue: '',
      },
    ],
  },
  {
    id: 'course',
    title: 'Học phần',
    fields: [
      { key: 'course_name', label: 'Học phần', defaultValue: 'Kỹ năng mềm' },
      { key: 'class_name', label: 'Lớp', defaultValue: '' },
      { key: 'lecturer_name', label: 'Giảng viên hướng dẫn', defaultValue: '' },
      { key: 'university_name', label: 'Trường / Khoa', defaultValue: '[Tên trường – cập nhật trong Thông tin nhóm]' },
    ],
  },
];

function defaultsOf(groups: KeyFieldGroup[]): KeyValueMap {
  const map: KeyValueMap = {};
  for (const g of groups)
    for (const f of g.fields) {
      if (f.image) {
        map[`${f.key}_url`] = f.defaultValue;
        map[`${f.key}_path`] = '';
      } else map[f.key] = f.defaultValue;
    }
  return map;
}

export const DEFAULT_CONTENT = defaultsOf(CONTENT_GROUPS);
export const DEFAULT_GROUP_INFO = defaultsOf(GROUP_INFO_GROUPS);
export const DEFAULT_SETTINGS = { ...defaultsOf(SETTINGS_GROUPS), ...DEFAULT_GROUP_INFO };

// ---------------------------------------------------------------------
// Dữ liệu mẫu cho chế độ xem trước (khi chưa cấu hình Supabase)
// ---------------------------------------------------------------------
const row = (i: number) => ({ id: `sample-${i}`, display_order: i, published: true });

const sampleFeatures: Feature[] = [
  { ...row(0), title: 'Tính năng mẫu 1', description: `${SAMPLE_PREFIX} Mô tả một tính năng nổi bật của LUMIN.`, icon: 'Lightbulb', image_url: null, image_path: null },
  { ...row(1), title: 'Tính năng mẫu 2', description: `${SAMPLE_PREFIX} Mô tả một tính năng khác.`, icon: 'Ear', image_url: null, image_path: null },
  { ...row(2), title: 'Tính năng mẫu 3', description: `${SAMPLE_PREFIX} Có thể thêm ảnh minh họa cho từng tính năng.`, icon: 'Moon', image_url: null, image_path: null },
];

const sampleGallery: GalleryItem[] = [
  { ...row(0), title: 'Poster mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ – hãy tải poster thật lên.`, category: 'poster', image_url: '/samples/poster.svg', image_path: null },
  { ...row(1), title: 'Ảnh nguyên mẫu mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ.`, category: 'prototype', image_url: '/samples/prototype.svg', image_path: null },
  { ...row(2), title: 'Phác thảo mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ.`, category: 'sketch', image_url: '/samples/sketch.svg', image_path: null },
  { ...row(3), title: 'Mindmap mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ.`, category: 'mindmap', image_url: '/samples/mindmap.svg', image_path: null },
  { ...row(4), title: 'Ảnh sản phẩm mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ.`, category: 'photo', image_url: '/samples/photo.svg', image_path: null },
  { ...row(5), title: 'Ảnh nhóm mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ – hãy tải ảnh cả nhóm lên.`, category: 'group', image_url: '/samples/prototype.svg', image_path: null },
  { ...row(6), title: 'Ảnh thành viên mẫu', description: `${SAMPLE_PREFIX} Ảnh giữ chỗ gắn với thành viên mẫu 1.`, category: 'member', image_url: '/samples/photo.svg', image_path: null, member_id: 'sample-0' },
];

const stageTitles = [
  ['Giai đoạn 1', 'Lên ý tưởng & brainstorm'],
  ['Giai đoạn 2', 'Nghiên cứu & lập kế hoạch'],
  ['Giai đoạn 3', 'Thiết kế sản phẩm'],
  ['Giai đoạn 4', 'Chế tạo nguyên mẫu'],
  ['Giai đoạn 5', 'Thử nghiệm & cải tiến'],
  ['Giai đoạn 6', 'Thuyết trình cuối kỳ'],
];
const sampleStages: DevelopmentStage[] = stageTitles.map(([label, title], i) => ({
  ...row(i),
  stage_label: label,
  title,
  description: `${SAMPLE_PREFIX} Mô tả ngắn những gì nhóm đã làm ở giai đoạn này.`,
  image_url: null,
  image_path: null,
}));

const sampleVideos: Video[] = [];

const sampleTeam: TeamMember[] = [1, 2, 3, 4].map((n, i) => ({
  ...row(i),
  full_name: `Thành viên mẫu ${n}`,
  role: 'Vai trò trong nhóm',
  responsibilities: `${SAMPLE_PREFIX} Nhiệm vụ chính của thành viên.`,
  bio: `${SAMPLE_PREFIX} Một câu giới thiệu ngắn.`,
  photo_url: null,
  photo_path: null,
  email: null,
  facebook_url: null,
  linkedin_url: null,
  github_url: null,
  student_id: null,
  quote: null,
  skills: `${SAMPLE_PREFIX} Kỹ năng, sở thích.`,
  contributions: `${SAMPLE_PREFIX} Những đóng góp cụ thể cho dự án LUMIN.`,
}));

const sampleActivities: TeamActivity[] = [
  { ...row(0), title: 'Buổi họp khởi động nhóm', date_label: '[Ngày]', location: '[Địa điểm]', description: `${SAMPLE_PREFIX} Mô tả hoạt động nhóm đã thực hiện.`, image_url: null, image_path: null },
  { ...row(1), title: 'Thực hành làm nguyên mẫu', date_label: '[Ngày]', location: '[Địa điểm]', description: `${SAMPLE_PREFIX} Mô tả hoạt động thực hành.`, image_url: null, image_path: null },
];

const sampleDocuments: TeamDocument[] = [
  { ...row(0), title: 'Hợp đồng thành lập nhóm', doc_type: 'charter', summary: `${SAMPLE_PREFIX} Mục tiêu, cam kết và chữ ký các thành viên.`, content: `${SAMPLE_PREFIX} Nội dung hợp đồng thành lập nhóm.`, file_url: null, file_path: null },
  { ...row(1), title: 'Quy tắc làm việc nhóm', doc_type: 'rules', summary: `${SAMPLE_PREFIX} Các quy tắc chính của nhóm.`, content: `${SAMPLE_PREFIX} Giờ giấc, deadline, cách ra quyết định…`, file_url: null, file_path: null },
  { ...row(2), title: 'Kế hoạch giao tiếp nhóm', doc_type: 'communication', summary: `${SAMPLE_PREFIX} Kênh liên lạc và lịch họp.`, content: `${SAMPLE_PREFIX} Zalo, Google Meet, họp mỗi tuần…`, file_url: null, file_path: null },
];

export const SAMPLE_DATA: SiteData = {
  content: DEFAULT_CONTENT,
  settings: DEFAULT_SETTINGS,
  features: sampleFeatures,
  gallery: sampleGallery,
  stages: sampleStages,
  videos: sampleVideos,
  team: sampleTeam,
  activities: sampleActivities,
  documents: sampleDocuments,
};

export function isSampleText(text: string | null | undefined): boolean {
  return Boolean(text && text.startsWith(SAMPLE_PREFIX));
}
