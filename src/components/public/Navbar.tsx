import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Sparkle } from './Sparkle';

export const NAV_ITEMS = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'features', label: 'Tính năng' },
  { id: 'gallery', label: 'Thư viện' },
  { id: 'process', label: 'Hành trình' },
  { id: 'videos', label: 'Video' },
  { id: 'team', label: 'Đội ngũ' },
  { id: 'summary', label: 'Tổng kết' },
];

export function Brand({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 ${light ? 'text-cream' : 'text-charcoal'}`}>
      <span className="relative flex h-4 w-4 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-glow/70 blur-[5px]" />
        <Sparkle className={`relative h-4 w-4 ${light ? 'text-glow' : 'text-amber'}`} />
      </span>
      <span className="font-display text-xl font-semibold tracking-[0.16em]">{name}</span>
    </span>
  );
}

export function Navbar({ siteName, visible }: { siteName: string; visible: Set<string> }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const items = NAV_ITEMS.filter((i) => visible.has(i.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Đánh dấu mục đang xem trên thanh điều hướng
  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items.map((i) => i.id).join(',')]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid ? 'bg-cream/90 shadow-[0_1px_0_rgba(42,35,72,0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Điều hướng chính">
        <a href="#top" className="rounded-md" aria-label={`${siteName} – về đầu trang`}>
          <Brand name={siteName} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === item.id ? 'bg-charcoal/[0.06] text-charcoal' : 'text-muted hover:text-charcoal'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-2 rounded-lg p-2 text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-charcoal/5 bg-cream lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base text-ink hover:bg-sand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
