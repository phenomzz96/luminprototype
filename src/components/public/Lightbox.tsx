import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { categoryLabel } from '../../lib/defaults';
import type { GalleryItem } from '../../lib/types';

interface Props {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const item = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = items.length;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % count);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + count) % count);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, count, onClose, onIndex]);

  if (!item) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#15130f]/95 text-cream"
      role="dialog"
      aria-modal="true"
      aria-label={`Xem ảnh: ${item.title}`}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <span className="text-xs tracking-[0.2em] text-stone-400 uppercase tabular-nums">
          {index + 1} / {count}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-full p-2 text-stone-300 hover:bg-white/10 hover:text-white"
          aria-label="Đóng (Esc)"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
        <img
          key={item.id}
          src={item.image_url}
          alt={item.title}
          className="reveal max-h-full max-w-full rounded-lg object-contain shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onIndex((index - 1 + count) % count);
              }}
              className="absolute left-2 rounded-full bg-white/10 p-3 hover:bg-white/20 sm:left-6"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onIndex((index + 1) % count);
              }}
              className="absolute right-2 rounded-full bg-white/10 p-3 hover:bg-white/20 sm:right-6"
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="mx-auto w-full max-w-3xl px-6 pt-4 pb-7 text-center">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-glow uppercase">{categoryLabel(item.category)}</p>
        <h3 className="mt-1.5 font-display text-xl">{item.title}</h3>
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-stone-300">{item.description}</p>
        )}
      </div>
    </div>,
    document.body,
  );
}
