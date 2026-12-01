import { Link } from 'react-router-dom';
import type { KeyValueMap } from '../../lib/types';
import { Brand, NAV_ITEMS } from './Navbar';

export function Footer({ settings, visible }: { settings: KeyValueMap; visible: Set<string> }) {
  const info = [
    settings.group_name && { label: 'Nhóm', value: settings.group_name },
    settings.course_name && { label: 'Học phần', value: settings.course_name },
    settings.university_name && { label: 'Đơn vị', value: settings.university_name },
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  return (
    <footer className="bg-[#1f1a38] text-stone-400">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Brand name={settings.site_name || 'LUMIN'} light />
          {settings.footer_description && (
            <p className="mt-5 max-w-sm text-sm leading-relaxed whitespace-pre-line">{settings.footer_description}</p>
          )}
          {settings.contact_email && (
            <a href={`mailto:${settings.contact_email}`} className="mt-4 inline-block text-sm text-glow hover:underline">
              {settings.contact_email}
            </a>
          )}
        </div>

        <nav aria-label="Liên kết chân trang">
          <p className="text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">Khám phá</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {NAV_ITEMS.filter((i) => visible.has(i.id)).map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} className="hover:text-cream">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {info.length > 0 && (
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">Dự án</p>
            <dl className="mt-4 space-y-2.5 text-sm">
              {info.map((i) => (
                <div key={i.label}>
                  <dt className="sr-only">{i.label}</dt>
                  <dd>
                    <span className="text-stone-500">{i.label}: </span>
                    <span className="text-stone-300">{i.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
      <div className="border-t border-white/5">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>{settings.copyright_text}</p>
          <Link to="/admin" className="text-stone-500 hover:text-stone-300">
            Quản trị nội dung
          </Link>
        </div>
      </div>
    </footer>
  );
}
