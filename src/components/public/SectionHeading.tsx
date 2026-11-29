interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'light' }: Props) {
  const center = align === 'center';
  return (
    <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${tone === 'dark' ? 'text-glow' : ''}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-3xl leading-tight font-semibold sm:text-4xl ${
          tone === 'dark' ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed ${tone === 'dark' ? 'text-stone-300' : 'text-muted'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
