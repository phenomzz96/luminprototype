import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Briefcase, Quote, Sparkles, UserRound, type LucideIcon } from 'lucide-react';
import { Gallery } from '../components/public/Gallery';
import { PublicShell } from '../components/public/PublicShell';
import { ContactLinks, MemberPhoto } from '../components/public/Team';
import { buttonClass } from '../components/ui/Button';
import type { SiteData, TeamMember } from '../lib/types';

function MemberDetail({ data, id }: { data: SiteData; id: string }) {
  const index = data.team.findIndex((m) => m.id === id);
  const member = data.team[index];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!member) {
    return (
      <main className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <p className="eyebrow">Không tìm thấy</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-charcoal">Thành viên này không tồn tại hoặc đang bị ẩn</h1>
        <Link to="/nhom" className={buttonClass('primary', 'md', 'mt-8')}>
          Xem tất cả thành viên
        </Link>
      </main>
    );
  }

  const sections: Array<{ label: string; text?: string | null; icon: LucideIcon }> = [
    { label: 'Giới thiệu', text: member.bio, icon: UserRound },
    { label: 'Nhiệm vụ trong nhóm', text: member.responsibilities, icon: Briefcase },
    { label: 'Đóng góp cho dự án', text: member.contributions, icon: Award },
    { label: 'Kỹ năng & sở thích', text: member.skills, icon: Sparkles },
  ];
  const filled = sections.filter((s) => s.text?.trim());
  const photos = data.gallery.filter((g) => g.member_id === member.id);
  const prev: TeamMember | undefined = data.team[index - 1];
  const next: TeamMember | undefined = data.team[index + 1];

  return (
    <main>
      <section className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(40% 50% at 20% 30%, rgba(201,182,255,0.45) 0%, rgba(201,182,255,0) 70%), radial-gradient(35% 45% at 85% 60%, rgba(255,220,174,0.3) 0%, rgba(255,220,174,0) 70%), linear-gradient(180deg, #f5f0ff 0%, #faf8ff 100%)',
          }}
          aria-hidden
        />
        <div className="container-page">
          <Link to="/nhom#members" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-charcoal">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Tất cả thành viên
          </Link>

          <div className="mt-8 grid items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr]">
            <div className="reveal mx-auto w-full max-w-[300px] overflow-hidden rounded-[2rem] border border-white/80 bg-beige/50 shadow-[0_40px_80px_-45px_rgba(42,35,72,0.55)] md:max-w-none">
              <div className="aspect-[4/5]">
                <MemberPhoto member={member} />
              </div>
            </div>
            <div className="reveal" style={{ animationDelay: '100ms' }}>
              {member.role && <p className="eyebrow">{member.role}</p>}
              <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-charcoal sm:text-5xl">
                {member.full_name}
              </h1>
              {member.student_id && <p className="mt-2 text-sm text-muted">MSSV: {member.student_id}</p>}
              {member.quote && (
                <blockquote className="mt-6 flex gap-3 rounded-2xl bg-white/70 p-5">
                  <Quote className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                  <p className="font-display text-lg leading-relaxed text-ink italic">{member.quote}</p>
                </blockquote>
              )}
              <div className="mt-6">
                <ContactLinks member={member} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {filled.length > 0 && (
        <section className="pb-20">
          <div className="container-page grid gap-5 md:grid-cols-2">
            {filled.map(({ label, text, icon: Icon }) => (
              <article key={label} className="rounded-[1.5rem] border border-beige/70 bg-white/70 p-7">
                <h2 className="flex items-center gap-2.5 text-base font-semibold text-charcoal">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-ember">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  {label}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <Gallery
          items={photos}
          id="member-photos"
          eyebrow="Hình ảnh"
          title={`Ảnh của ${member.full_name}`}
          className="bg-sand/60"
        />
      )}

      {(prev || next) && (
        <nav aria-label="Thành viên khác" className="border-t border-beige/70">
          <div className="container-page flex items-center justify-between gap-4 py-8">
            {prev ? (
              <Link to={`/thanh-vien/${prev.id}`} className="group flex items-center gap-2 text-sm text-muted hover:text-charcoal">
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" aria-hidden />
                <span>
                  <span className="block text-xs">Trước</span>
                  <span className="font-medium text-charcoal">{prev.full_name}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/thanh-vien/${next.id}`} className="group flex items-center gap-2 text-right text-sm text-muted hover:text-charcoal">
                <span>
                  <span className="block text-xs">Tiếp theo</span>
                  <span className="font-medium text-charcoal">{next.full_name}</span>
                </span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            )}
          </div>
        </nav>
      )}
    </main>
  );
}

export default function MemberPage() {
  const { id = '' } = useParams();
  return (
    <PublicShell
      page="other"
      title={(d) => {
        const m = d.team.find((x) => x.id === id);
        return m ? `${m.full_name} – Nhóm LUMIN` : 'Thành viên – Nhóm LUMIN';
      }}
    >
      {(data) => <MemberDetail data={data} id={id} />}
    </PublicShell>
  );
}
