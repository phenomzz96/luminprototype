import { BookOpen, Building2, GraduationCap, Heart, Target, UserRound, Users, type LucideIcon } from 'lucide-react';
import { Activities } from '../components/public/Activities';
import { Documents } from '../components/public/Documents';
import { Gallery } from '../components/public/Gallery';
import { PublicShell } from '../components/public/PublicShell';
import { Sparkle, SparkleField } from '../components/public/Sparkle';
import { Team } from '../components/public/Team';
import type { KeyValueMap, SiteData } from '../lib/types';

const STARS = [
  { top: '20%', left: '6%', size: 12 },
  { top: '14%', left: '88%', size: 16 },
  { top: '72%', left: '94%', size: 10 },
  { top: '80%', left: '40%', size: 9 },
];

function GroupHero({ settings, memberCount }: { settings: KeyValueMap; memberCount: number }) {
  const facts: Array<{ icon: LucideIcon; label: string; value: string }> = [
    { icon: BookOpen, label: 'Học phần', value: settings.course_name },
    { icon: Users, label: 'Lớp', value: settings.class_name },
    { icon: GraduationCap, label: 'Giảng viên', value: settings.lecturer_name },
    { icon: Building2, label: 'Đơn vị', value: settings.university_name },
    { icon: UserRound, label: 'Thành viên', value: memberCount ? `${memberCount} người` : '' },
  ].filter((f) => f.value?.trim());

  return (
    <section id="group-top" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(45% 55% at 85% 25%, rgba(201,182,255,0.5) 0%, rgba(201,182,255,0) 70%), radial-gradient(30% 35% at 8% 50%, rgba(255,220,174,0.3) 0%, rgba(255,220,174,0) 70%), linear-gradient(180deg, #f5f0ff 0%, #faf8ff 100%)',
        }}
        aria-hidden
      />
      <SparkleField stars={STARS} />
      <div className="container-page grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="reveal mx-auto flex h-40 w-40 items-center justify-center overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 shadow-[0_30px_60px_-35px_rgba(42,35,72,0.45)] sm:h-48 sm:w-48">
          {settings.group_logo_url ? (
            <img
              src={settings.group_logo_url}
              alt={`Logo ${settings.group_name || 'nhóm'}`}
              className="h-full w-full object-contain p-4"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-center text-xs text-muted">
              <Sparkle className="h-12 w-12 text-amber" />
              <span>Logo nhóm</span>
            </div>
          )}
        </div>
        <div className="reveal text-center md:text-left" style={{ animationDelay: '100ms' }}>
          <p className="eyebrow">Về nhóm</p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-charcoal sm:text-5xl">
            {settings.group_name || 'Nhóm LUMIN'}
          </h1>
          {settings.group_slogan && (
            <p className="mt-3 font-display text-xl text-ember italic sm:text-2xl">“{settings.group_slogan}”</p>
          )}
          {facts.length > 0 && (
            <ul className="mt-7 flex flex-wrap justify-center gap-2 md:justify-start">
              {facts.map(({ icon: Icon, label, value }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-beige bg-white/70 px-3.5 py-1.5 text-sm"
                >
                  <Icon className="h-4 w-4 text-ember" aria-hidden />
                  <span className="text-muted">{label}:</span>
                  <span className="font-medium text-charcoal">{value}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function GroupAbout({ settings }: { settings: KeyValueMap }) {
  const blocks = [
    { key: 'group_goals', label: 'Mục tiêu của nhóm', icon: Target },
    { key: 'group_values', label: 'Tinh thần làm việc', icon: Heart },
  ].filter((b) => settings[b.key]?.trim());
  if (!settings.group_intro?.trim() && !blocks.length) return null;

  return (
    <section id="group-about" className="pb-4">
      <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        {settings.group_intro?.trim() && (
          <div>
            <p className="eyebrow">Giới thiệu chung</p>
            <p className="mt-4 font-display text-xl leading-relaxed whitespace-pre-line text-charcoal sm:text-2xl">
              {settings.group_intro}
            </p>
          </div>
        )}
        {blocks.length > 0 && (
          <div className="space-y-4">
            {blocks.map(({ key, label, icon: Icon }) => (
              <article key={key} className="rounded-[1.5rem] border border-beige/70 bg-white/70 p-6">
                <h2 className="flex items-center gap-2.5 text-base font-semibold text-charcoal">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-ember">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-muted">{settings[key]}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function GroupPage() {
  return (
    <PublicShell page="group" title={(d: SiteData) => `${d.settings.group_name || 'Nhóm'} – Về nhóm LUMIN`}>
      {(data) => {
        const groupPhotos = data.gallery.filter((g) => g.category === 'group' || g.category === 'activity');
        return (
          <main>
            <GroupHero settings={data.settings} memberCount={data.team.length} />
            <GroupAbout settings={data.settings} />
            <Team
              items={data.team}
              id="members"
              eyebrow="Thành viên"
              title="Những gương mặt của nhóm"
              intro="Bấm vào từng thành viên để xem thông tin chi tiết."
              tinted={false}
            />
            <Activities items={data.activities} />
            <Documents items={data.documents} />
            <Gallery
              items={groupPhotos}
              id="group-photos"
              eyebrow="Hình ảnh nhóm"
              title="Khoảnh khắc của nhóm"
              intro="Ảnh cả nhóm và các buổi hoạt động."
              emptyTitle="Hình ảnh nhóm đang được cập nhật"
              className="bg-sand/60"
            />
          </main>
        );
      }}
    </PublicShell>
  );
}
