import { iconFor } from '../../lib/icons';
import type { Feature } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';

export function Features({ items, intro }: { items: Feature[]; intro?: string }) {
  return (
    <section id="features" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Tính năng" title="Điều làm nên LUMIN" intro={intro} />
        {items.length === 0 ? (
          <EmptyState title="Tính năng đang được cập nhật" />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((f) => {
              const Icon = iconFor(f.icon);
              return (
                <li
                  key={f.id}
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-beige/70 bg-cream transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(42,35,72,0.35)]"
                >
                  {f.image_url ? (
                    <div className="aspect-[4/3] overflow-hidden bg-beige/40">
                      <img
                        src={f.image_url}
                        alt={f.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-7">
                    {(f.icon || !f.image_url) && (
                      <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-glow/25 text-ember">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    )}
                    <h3 className="text-lg font-semibold text-charcoal">{f.title}</h3>
                    {f.description && (
                      <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-muted">{f.description}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
