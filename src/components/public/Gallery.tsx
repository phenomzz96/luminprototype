import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_CATEGORIES, categoryLabel } from '../../lib/defaults';
import type { GalleryItem } from '../../lib/types';
import { EmptyState } from '../ui/States';
import { Lightbox } from './Lightbox';
import { SectionHeading } from './SectionHeading';

export function Gallery({
  items,
  intro,
  id = 'gallery',
  eyebrow = 'Thư viện',
  title = 'Poster & hình ảnh dự án',
  emptyTitle = 'Thư viện đang được cập nhật',
  className = '',
}: {
  items: GalleryItem[];
  intro?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  emptyTitle?: string;
  className?: string;
}) {
  const [filter, setFilter] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => GALLERY_CATEGORIES.filter((c) => items.some((i) => i.category === c.value)),
    [items],
  );
  const visible = filter === 'all' ? items : items.filter((i) => i.category === filter);

  return (
    <section id={id} className={`py-24 sm:py-32 ${className}`}>
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />

        {items.length === 0 ? (
          <EmptyState title={emptyTitle} description="Hình ảnh sẽ sớm xuất hiện tại đây." />
        ) : (
          <>
            {categories.length > 1 && (
              <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={`Lọc ${title} theo loại`}>
                {[{ value: 'all', label: 'Tất cả' }, ...categories].map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    aria-pressed={filter === c.value}
                    onClick={() => setFilter(c.value)}
                    className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                      filter === c.value
                        ? 'border-charcoal bg-charcoal text-cream'
                        : 'border-beige bg-white/60 text-muted hover:border-stone-400 hover:text-charcoal'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}

            <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
              {visible.map((item, i) => (
                <li key={item.id} className="mb-5 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="group relative block w-full overflow-hidden rounded-2xl bg-sand text-left"
                    aria-label={`Phóng to ảnh: ${item.title}`}
                  >
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/75 via-charcoal/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-white/85 p-2 text-charcoal opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden />
                    </span>
                  </button>
                  <div className="mt-3 px-1">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-ember uppercase">
                      {categoryLabel(item.category)}
                    </p>
                    <p className="mt-1 font-medium text-charcoal">{item.title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {openIndex !== null && visible.length > 0 && (
        <Lightbox items={visible} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
