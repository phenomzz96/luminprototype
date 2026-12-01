import { ExternalLink, Mail } from 'lucide-react';
import type { TeamMember } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';

function initials(name: string): string {
  const parts = name.replace(/\[.*?\]/g, '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'L';
  const last = parts[parts.length - 1];
  return (parts.length > 1 ? parts[0][0] + last[0] : last.slice(0, 2)).toUpperCase();
}

function links(m: TeamMember) {
  return [
    m.facebook_url && { href: m.facebook_url, label: 'Facebook' },
    m.linkedin_url && { href: m.linkedin_url, label: 'LinkedIn' },
    m.github_url && { href: m.github_url, label: 'GitHub' },
  ].filter(Boolean) as Array<{ href: string; label: string }>;
}

export function Team({ items, intro }: { items: TeamMember[]; intro?: string }) {
  return (
    <section id="team" className="bg-sand/60 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Đội ngũ" title="Những người thắp sáng LUMIN" intro={intro} />
        {items.length === 0 ? (
          <EmptyState title="Thông tin đội ngũ đang được cập nhật" />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((m) => (
              <li key={m.id} className="flex flex-col overflow-hidden rounded-[1.5rem] border border-beige/70 bg-cream">
                <div className="aspect-[4/5] overflow-hidden bg-beige/50">
                  {m.photo_url ? (
                    <img src={m.photo_url} alt={m.full_name} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center font-display text-5xl text-ember/80"
                      style={{ background: 'radial-gradient(circle at 50% 38%, #fff1dc 0%, #ece4ff 45%, #ddd0fb 100%)' }}
                      aria-hidden
                    >
                      {initials(m.full_name)}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-charcoal">{m.full_name}</h3>
                  {m.role && <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-ember uppercase">{m.role}</p>}
                  {m.responsibilities && (
                    <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-ink">
                      <span className="sr-only">Nhiệm vụ: </span>
                      {m.responsibilities}
                    </p>
                  )}
                  {m.bio && <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-muted">{m.bio}</p>}

                  {(m.email || links(m).length > 0) && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {m.email && (
                        <a
                          href={`mailto:${m.email}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-beige px-3 py-1 text-xs text-muted hover:border-stone-400 hover:text-charcoal"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden /> Email
                        </a>
                      )}
                      {links(m).map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-beige px-3 py-1 text-xs text-muted hover:border-stone-400 hover:text-charcoal"
                        >
                          {l.label} <ExternalLink className="h-3 w-3" aria-hidden />
                        </a>
                      ))}
                    </div>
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
