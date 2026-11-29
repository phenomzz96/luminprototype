import type { Video } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';
import { VideoPlayer } from './VideoPlayer';

export function Videos({ items, intro }: { items: Video[]; intro?: string }) {
  return (
    <section id="videos" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Video" title="LUMIN qua ống kính" intro={intro} />
        {items.length === 0 ? (
          <EmptyState title="Video đang được cập nhật" description="Video giới thiệu sản phẩm sẽ sớm có mặt tại đây." />
        ) : (
          <ul className={`grid gap-8 ${items.length > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-4xl'}`}>
            {items.map((v) => (
              <li key={v.id} className="overflow-hidden rounded-[1.5rem] border border-beige/70 bg-white/60">
                <VideoPlayer video={v} />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-charcoal">{v.title}</h3>
                  {v.description && (
                    <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-muted">{v.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
