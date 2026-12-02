import { BUCKET, SUPABASE_ANON_KEY, SUPABASE_URL, requireSupabase } from './supabase';

export const MB = 1024 * 1024;

export const UPLOAD_RULES = {
  image: {
    maxBytes: 10 * MB,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'],
    accept: 'image/jpeg,image/png,image/webp,image/gif,image/avif',
    label: 'JPG, PNG, WEBP, GIF hoặc AVIF · tối đa 10 MB',
  },
  video: {
    // 50 MB = giới hạn kích thước tệp mặc định của gói Supabase Free.
    maxBytes: 50 * MB,
    mimeTypes: ['video/mp4'],
    accept: 'video/mp4',
    label: 'MP4 (khuyến nghị H.264) · tối đa 50 MB',
  },
  document: {
    maxBytes: 10 * MB,
    mimeTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
    accept: 'application/pdf,image/jpeg,image/png,image/webp',
    label: 'PDF hoặc ảnh chụp (JPG, PNG, WEBP) · tối đa 10 MB',
  },
} as const;

export type UploadKind = keyof typeof UPLOAD_RULES;

export interface UploadResult {
  path: string;
  publicUrl: string;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < MB) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / MB).toFixed(1)} MB`;
}

/** Trả về thông báo lỗi nếu tệp không hợp lệ, hoặc null nếu hợp lệ. */
export function validateFile(file: File, kind: UploadKind): string | null {
  const rule = UPLOAD_RULES[kind];
  if (!(rule.mimeTypes as readonly string[]).includes(file.type)) {
    if (kind === 'video') return `Chỉ hỗ trợ video MP4. Tệp "${file.name}" có định dạng không phù hợp.`;
    if (kind === 'document')
      return `Chỉ hỗ trợ tệp PDF hoặc ảnh chụp. Nếu là file Word, hãy lưu thành PDF (File → Save As → PDF) rồi tải lên.`;
    return `Định dạng ảnh không được hỗ trợ. Hãy dùng ${rule.label.split(' · ')[0]}.`;
  }
  if (file.size > rule.maxBytes) {
    return `Tệp "${file.name}" nặng ${formatBytes(file.size)}, vượt giới hạn ${formatBytes(rule.maxBytes)}.${
      kind === 'video'
        ? ' Hãy nén video hoặc đăng lên YouTube rồi dán link.'
        : kind === 'document'
          ? ' Hãy nén tệp PDF trước khi tải lên.'
          : ' Hãy giảm kích thước ảnh trước khi tải lên.'
    }`;
  }
  return null;
}

function safeFileName(name: string): string {
  const dot = name.lastIndexOf('.');
  const ext = dot > -1 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, '') : '';
  const base = (dot > -1 ? name.slice(0, dot) : name)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
    .slice(0, 60) || 'file';
  return ext ? `${base}.${ext}` : base;
}

export function publicUrlFor(path: string): string {
  return requireSupabase().storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/**
 * Tải tệp lên Supabase Storage bằng XMLHttpRequest để hiển thị được % tiến trình.
 * (supabase-js chưa hỗ trợ sự kiện tiến trình tải lên.)
 */
export async function uploadFile(
  file: File,
  folder: string,
  kind: UploadKind,
  onProgress?: (percent: number) => void,
): Promise<UploadResult> {
  const invalid = validateFile(file, kind);
  if (invalid) throw new Error(invalid);

  const sb = requireSupabase();
  const { data } = await sb.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');

  const rand = Math.random().toString(36).slice(2, 8);
  const path = `${folder}/${Date.now()}-${rand}-${safeFileName(file.name)}`;
  const endpoint = `${SUPABASE_URL}/storage/v1/object/${encodeURIComponent(BUCKET)}/${path
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;

  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.setRequestHeader('apikey', SUPABASE_ANON_KEY);
    xhr.setRequestHeader('x-upsert', 'false');
    xhr.setRequestHeader('cache-control', '31536000');
    xhr.setRequestHeader('Content-Type', file.type);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(100);
        resolve();
        return;
      }
      let message = `Tải lên thất bại (mã ${xhr.status}).`;
      try {
        const body = JSON.parse(xhr.responseText) as { message?: string; error?: string };
        message = body.message || body.error || message;
      } catch {
        /* giữ thông báo mặc định */
      }
      if (xhr.status === 413) message = `Payload too large: ${message}`;
      reject(new Error(message));
    };
    xhr.onerror = () => reject(new Error('Failed to fetch'));
    xhr.onabort = () => reject(new Error('Đã hủy tải lên.'));
    xhr.send(file);
  });

  return { path, publicUrl: publicUrlFor(path) };
}

/** Xóa tệp khỏi Storage. Lỗi được bỏ qua (không chặn thao tác chính). */
export async function removeFiles(paths: Array<string | null | undefined>): Promise<void> {
  const list = paths.filter((p): p is string => Boolean(p));
  if (!list.length) return;
  try {
    await requireSupabase().storage.from(BUCKET).remove(list);
  } catch {
    /* tệp mồ côi không ảnh hưởng tới website */
  }
}
