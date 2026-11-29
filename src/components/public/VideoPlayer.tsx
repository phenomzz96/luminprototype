import { useState } from 'react';
import { Play } from 'lucide-react';
import { isYouTubeShorts, youTubeEmbedUrl, youTubeThumbnail } from '../../lib/youtube';
import type { Video } from '../../lib/types';

/**
 * Trình phát video: YouTube (chỉ tải iframe khi người xem bấm phát, giúp trang nhẹ hơn)
 * hoặc video MP4 tải lên (thẻ <video> gốc của trình duyệt).
 */
export function VideoPlayer({ video }: { video: Pick<Video, 'title' | 'source_type' | 'youtube_id' | 'youtube_url' | 'video_url'> }) {
  const [playing, setPlaying] = useState(false);

  if (video.source_type === 'youtube' && video.youtube_id) {
    const shorts = isYouTubeShorts(video.youtube_url);
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
        {playing ? (
          <iframe
            src={youTubeEmbedUrl(video.youtube_id, true)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className={`absolute top-0 h-full ${shorts ? 'left-1/2 aspect-[9/16] w-auto -translate-x-1/2' : 'left-0 w-full'}`}
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Phát video: ${video.title}`}
          >
            <img
              src={youTubeThumbnail(video.youtube_id)}
              alt=""
              loading="lazy"
              className={`h-full w-full ${shorts ? 'object-contain' : 'object-cover'} opacity-90 transition group-hover:opacity-100`}
            />
            <span className="absolute inset-0 bg-charcoal/20 transition group-hover:bg-charcoal/10" />
            <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 text-charcoal shadow-xl transition group-hover:scale-105">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden />
            </span>
          </button>
        )}
      </div>
    );
  }

  if (video.source_type === 'upload' && video.video_url) {
    return (
      <video
        src={video.video_url}
        controls
        preload="metadata"
        playsInline
        className="aspect-video w-full bg-black"
        aria-label={video.title}
      >
        Trình duyệt của bạn không hỗ trợ phát video.
      </video>
    );
  }

  return (
    <div className="flex aspect-video w-full items-center justify-center bg-stone-200 text-sm text-muted">
      Video chưa sẵn sàng
    </div>
  );
}
