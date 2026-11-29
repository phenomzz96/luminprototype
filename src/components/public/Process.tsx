import type { DevelopmentStage } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';

export function Process({ items, intro }: { items: DevelopmentStage[]; intro?: string }) {
  return (
    <section id="process" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Hành trình phát triển" title="Từ ý tưởng đến nguyên mẫu" intro={intro} />

        {items.length === 0 ? (
          <EmptyState title="Hành trình đang được cập nhật" />
        ) : (
          <ol className="relative mx-auto max-w-3xl">
            <span
              className="absolute top-2 bottom-2 left-[19px] w-px bg-linear-to-b from-glow via-beige to-beige sm:left-[23px]"
              aria-hidden
            />
            {items.map((stage, i) => (
              <li key={stage.id} className="relative pb-12 pl-14 last:pb-0 sm:pl-20">
                <span
                  className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-cream font-display text-sm font-semibold text-ember shadow-[0_0_0_6px_var(--color-sand)] sm:h-12 sm:w-12 sm:text-base"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                {stage.stage_label && (
                  <p className="pt-1 text-xs font-semibold tracking-[0.18em] text-muted uppercase sm:pt-2">
                    {stage.stage_label}
                  </p>
                )}
                <h3 className="mt-1.5 text-xl font-semibold text-charcoal">{stage.title}</h3>
                {stage.description && (
                  <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-muted">{stage.description}</p>
                )}
                {stage.image_url && (
                  <div className="mt-5 overflow-hidden rounded-2xl bg-beige/40">
                    <img src={stage.image_url} alt={stage.title} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
