import { Compass, FlaskConical, GraduationCap, Trophy } from 'lucide-react';
import type { KeyValueMap } from '../../lib/types';
import { SectionHeading } from './SectionHeading';

const BLOCKS = [
  { key: 'summary_results', label: 'Kết quả nguyên mẫu', icon: Trophy },
  { key: 'summary_learned', label: 'Điều nhóm học được', icon: GraduationCap },
  { key: 'summary_challenges', label: 'Thử thách & giải pháp', icon: FlaskConical },
  { key: 'summary_future', label: 'Hướng phát triển', icon: Compass },
];

export function Summary({ content }: { content: KeyValueMap }) {
  const blocks = BLOCKS.filter((b) => content[b.key]?.trim());
  return (
    <section id="summary" className="relative overflow-hidden bg-charcoal py-24 text-cream sm:py-32">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-40"
        style={{ background: 'radial-gradient(closest-side, rgba(246,200,103,0.45), rgba(246,200,103,0))' }}
        aria-hidden
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Tổng kết"
          title="Kết quả của hành trình"
          intro={content.summary_intro}
          tone="dark"
          align="center"
        />
        {blocks.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {blocks.map(({ key, label, icon: Icon }) => (
              <article key={key} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-glow/15 text-glow">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold">{label}</h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed whitespace-pre-line text-stone-300">{content[key]}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
