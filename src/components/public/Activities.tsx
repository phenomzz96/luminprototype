import { CalendarDays, MapPin } from 'lucide-react';
import type { TeamActivity } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';
import { Sparkle } from './Sparkle';

export function Activities({ items }: { items: TeamActivity[] }) {
  return (
    <section id="activities" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Hoạt động nhóm"
          title="Cùng nhau thực hành & làm việc"
          intro="Những buổi họp, buổi thực hành và hoạt động nhóm trong suốt học phần."
        />
        {items.length === 0 ? (
          <EmptyState title="Hoạt động nhóm đang được cập nhật" />
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {items.map((a) => (
              <li key={a.id} className="flex flex-col overflow-hidden rounded-[1.5rem] border border-beige/70 bg-cream sm:flex-row">
                <div className="aspect-[16/10] shrink-0 overflow-hidden bg-beige/40 sm:aspect-auto sm:w-48">
                  {a.image_url ? (
                    <img src={a.image_url} alt={a.title} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div
                      className="flex h-full min-h-32 w-full items-center justify-center"
                      style={{ background: 'radial-gradient(circle at 50% 45%, #fff1dc 0%, #ece4ff 55%, #ddd0fb 100%)' }}
                      aria-hidden
                    >
                      <Sparkle className="h-8 w-8 text-amber" />
                    </div>
                  )}
                </div>
                <div className="flex-1 p-6">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    {a.date_label && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-ember" aria-hidden /> {a.date_label}
                      </span>
                    )}
                    {a.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-ember" aria-hidden /> {a.location}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-charcoal">{a.title}</h3>
                  {a.description && (
                    <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-muted">{a.description}</p>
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
