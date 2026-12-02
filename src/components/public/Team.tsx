import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import type { TeamMember } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';

export function initials(name: string): string {
  const parts = name.replace(/\[.*?\]/g, '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'L';
  const last = parts[parts.length - 1];
  return (parts.length > 1 ? parts[0][0] + last[0] : last.slice(0, 2)).toUpperCase();
}

export function memberLinks(m: TeamMember) {
  return [
    m.facebook_url && { href: m.facebook_url, label: 'Facebook' },
    m.linkedin_url && { href: m.linkedin_url, label: 'LinkedIn' },
    m.github_url && { href: m.github_url, label: 'GitHub' },
  ].filter(Boolean) as Array<{ href: string; label: string }>;
}

export function MemberPhoto({ member, className = '' }: { member: TeamMember; className?: string }) {
  return member.photo_url ? (
    <img src={member.photo_url} alt={member.full_name} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  ) : (
    <div
      className={`flex h-full w-full items-center justify-center font-display text-5xl text-ember/80 ${className}`}
      style={{ background: 'radial-gradient(circle at 50% 38%, #fff1dc 0%, #ece4ff 45%, #ddd0fb 100%)' }}
      aria-hidden
    >
      {initials(member.full_name)}
    </div>
  );
}

export function ContactLinks({ member }: { member: TeamMember }) {
  const links = memberLinks(member);
  if (!member.email && !links.length) return null;
  const pill =
    'inline-flex items-center gap-1.5 rounded-full border border-beige px-3 py-1 text-xs text-muted hover:border-amber hover:text-charcoal';
  return (
    <div className="flex flex-wrap gap-2">
      {member.email && (
        <a href={`mailto:${member.email}`} className={pill}>
          <Mail className="h-3.5 w-3.5" aria-hidden /> Email
        </a>
      )}
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={pill}>
          {l.label} <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      ))}
    </div>
  );
}

export function Team({
  items,
  intro,
  id = 'team',
  eyebrow = 'Đội ngũ',
  title = 'Những người thắp sáng LUMIN',
  showGroupLink = false,
  tinted = true,
}: {
  items: TeamMember[];
  intro?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  showGroupLink?: boolean;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={`${tinted ? 'bg-sand/60' : ''} py-24 sm:py-32`}>
      <div className="container-page">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
          {showGroupLink && (
            <Link
              to="/nhom"
              className="mb-12 inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ember hover:text-charcoal"
            >
              Xem trang nhóm <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
        {items.length === 0 ? (
          <EmptyState title="Thông tin đội ngũ đang được cập nhật" />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((m) => (
              <li
                key={m.id}
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-beige/70 bg-cream transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(42,35,72,0.35)]"
              >
                <Link to={`/thanh-vien/${m.id}`} className="block" aria-label={`Xem chi tiết: ${m.full_name}`}>
                  <div className="aspect-[4/5] overflow-hidden bg-beige/50">
                    <MemberPhoto member={m} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-charcoal">
                    <Link to={`/thanh-vien/${m.id}`} className="hover:text-ember">
                      {m.full_name}
                    </Link>
                  </h3>
                  {m.role && <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-ember uppercase">{m.role}</p>}
                  {m.responsibilities && (
                    <p className="mt-4 line-clamp-4 text-sm leading-relaxed whitespace-pre-line text-ink">
                      <span className="sr-only">Nhiệm vụ: </span>
                      {m.responsibilities}
                    </p>
                  )}
                  <div className="mt-auto space-y-4 pt-5">
                    <ContactLinks member={m} />
                    <Link
                      to={`/thanh-vien/${m.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ember hover:text-charcoal"
                    >
                      Xem chi tiết <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
