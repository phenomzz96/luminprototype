import { ArrowDown, ArrowRight } from 'lucide-react';
import type { KeyValueMap } from '../../lib/types';
import { buttonClass } from '../ui/Button';
import { LampIllustration } from './LampIllustration';

export function Hero({ content, settings }: { content: KeyValueMap; settings: KeyValueMap }) {
  const image = content.hero_image_url;
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* Nền ánh sáng ấm */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 55% at 72% 42%, rgba(246,200,103,0.28) 0%, rgba(246,200,103,0) 70%), linear-gradient(180deg, #fbf7f0 0%, #f6efe3 100%)',
        }}
        aria-hidden
      />

      <div className="container-page grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-20">
        <div className="reveal order-2 md:order-1">
          {content.hero_eyebrow && <p className="eyebrow">{content.hero_eyebrow}</p>}
          <h1 className="mt-5 font-display text-6xl leading-[0.95] font-semibold tracking-[0.06em] text-charcoal sm:text-7xl lg:text-8xl">
            {content.hero_title || 'LUMIN'}
          </h1>
          {content.hero_tagline && (
            <p className="mt-5 font-display text-2xl text-ember italic sm:text-3xl">{content.hero_tagline}</p>
          )}
          {content.hero_intro && (
            <p className="mt-6 max-w-xl text-base leading-relaxed whitespace-pre-line text-muted sm:text-lg">
              {content.hero_intro}
            </p>
          )}
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#about" className={buttonClass('primary', 'lg')}>
              {settings.cta_primary_label || 'Khám phá sản phẩm'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#team" className={buttonClass('secondary', 'lg', 'bg-white/70')}>
              {settings.cta_secondary_label || 'Gặp gỡ đội ngũ'}
            </a>
          </div>
        </div>

        <div className="reveal relative order-1 mx-auto w-full max-w-[260px] sm:max-w-sm md:order-2 md:max-w-none" style={{ animationDelay: '120ms' }}>
          <div className="glow-orb glow-breathe absolute inset-[8%] -z-10 rounded-full" aria-hidden />
          {image ? (
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-white/60 bg-sand shadow-[0_40px_80px_-40px_rgba(35,32,28,0.45)]">
              <img
                src={image}
                alt="Sản phẩm LUMIN"
                className="aspect-[4/5] w-full object-cover"
                fetchPriority="high"
              />
            </div>
          ) : (
            <LampIllustration className="mx-auto w-full max-w-[420px] drop-shadow-[0_30px_40px_rgba(185,119,31,0.18)]" />
          )}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-[0.2em] text-muted uppercase hover:text-charcoal md:flex"
      >
        Cuộn xuống <ArrowDown className="h-3.5 w-3.5" aria-hidden />
      </a>
    </section>
  );
}
