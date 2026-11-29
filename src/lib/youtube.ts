const ID_RE = /^[A-Za-z0-9_-]{11}$/;

/**
 * Lấy video ID từ các dạng link YouTube phổ biến:
 *  - https://www.youtube.com/watch?v=ID
 *  - https://youtu.be/ID
 *  - https://www.youtube.com/shorts/ID
 *  - https://www.youtube.com/embed/ID, /live/ID, m.youtube.com, music.youtube.com
 *  - hoặc chỉ dán ID (11 ký tự)
 */
export function parseYouTubeId(input: string | null | undefined): string | null {
  if (!input) return null;
  const value = input.trim();
  if (ID_RE.test(value)) return value;

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  const segments = url.pathname.split('/').filter(Boolean);

  if (host === 'youtu.be') {
    return ID_RE.test(segments[0] ?? '') ? segments[0] : null;
  }

  const ytHosts = ['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'];
  if (!ytHosts.includes(host)) return null;

  const v = url.searchParams.get('v');
  if (v && ID_RE.test(v)) return v;

  const prefixed = ['shorts', 'embed', 'live', 'v', 'e'];
  if (segments.length >= 2 && prefixed.includes(segments[0]) && ID_RE.test(segments[1])) {
    return segments[1];
  }
  return null;
}

export function isYouTubeShorts(input: string | null | undefined): boolean {
  return Boolean(input && /youtube\.com\/shorts\//i.test(input));
}

export function youTubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youTubeEmbedUrl(id: string, autoplay = false): string {
  const params = new URLSearchParams({ rel: '0', modestbranding: '1' });
  if (autoplay) params.set('autoplay', '1');
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
