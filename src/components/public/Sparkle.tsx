import type { CSSProperties } from 'react';

/** Ngôi sao 4 cánh – biểu tượng ánh sáng của LUMIN. */
export function Sparkle({
  className = '',
  style,
  color = 'currentColor',
}: {
  className?: string;
  style?: CSSProperties;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill={color}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
    </svg>
  );
}

/** Vài ngôi sao lấp lánh trang trí, đặt tuyệt đối trong một khối có position: relative. */
export function SparkleField({
  stars,
  tone = 'light',
}: {
  stars: Array<{ top: string; left: string; size: number; delay?: number }>;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {stars.map((s, i) => (
        <Sparkle
          key={i}
          className="twinkle absolute"
          color={tone === 'dark' ? '#efe7ff' : i % 2 ? '#c9b6ff' : '#ffd29a'}
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${s.delay ?? i * 0.7}s` }}
        />
      ))}
    </div>
  );
}
