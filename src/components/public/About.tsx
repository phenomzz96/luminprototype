import type { KeyValueMap } from '../../lib/types';
import { SectionHeading } from './SectionHeading';

const POINTS: Array<{ key: string; label: string }> = [
  { key: 'about_why', label: 'Vì sao chúng tôi làm LUMIN' },
  { key: 'about_inspiration', label: 'Cảm hứng thiết kế' },
  { key: 'about_problem', label: 'Vấn đề hướng tới' },
  { key: 'about_concept', label: 'Ý tưởng cốt lõi' },
];

export function About({ content }: { content: KeyValueMap }) {
  const points = POINTS.filter((p) => content[p.key]?.trim());
  const image = content.about_image_url;

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Về LUMIN" title={content.about_title || 'Giới thiệu sản phẩm'} />

        <div className={`grid gap-12 ${image ? 'lg:grid-cols-[0.9fr_1.1fr]' : ''}`}>
          {image && (
            <div className="overflow-hidden rounded-[2rem] bg-sand">
              <img src={image} alt="Hình ảnh giới thiệu LUMIN" loading="lazy" className="aspect-[4/5] h-full w-full object-cover" />
            </div>
          )}

          <div>
            {content.about_what && (
              <p className="max-w-3xl font-display text-2xl leading-relaxed whitespace-pre-line text-charcoal sm:text-[1.7rem]">
                {content.about_what}
              </p>
            )}

            {points.length > 0 && (
              <dl className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-beige bg-beige ${image ? '' : 'sm:grid-cols-2'}`}>
                {points.map((p, i) => (
                  <div key={p.key} className="bg-cream p-6 sm:p-7">
                    <dt className="flex items-center gap-3 text-sm font-semibold text-charcoal">
                      <span className="font-display text-lg text-amber">0{i + 1}</span>
                      {p.label}
                    </dt>
                    <dd className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-muted">{content[p.key]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
