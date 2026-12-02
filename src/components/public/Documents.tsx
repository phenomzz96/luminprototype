import { useState } from 'react';
import { BookOpen, ExternalLink, ClipboardList, Handshake, MessagesSquare, ScrollText, type LucideIcon } from 'lucide-react';
import { documentTypeLabel } from '../../lib/defaults';
import type { DocumentType, TeamDocument } from '../../lib/types';
import { Button, buttonClass } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { EmptyState } from '../ui/States';
import { SectionHeading } from './SectionHeading';

const ICONS: Record<DocumentType, LucideIcon> = {
  charter: Handshake,
  rules: ScrollText,
  communication: MessagesSquare,
  plan: ClipboardList,
  other: ClipboardList,
};

export function Documents({ items }: { items: TeamDocument[] }) {
  const [reading, setReading] = useState<TeamDocument | null>(null);

  return (
    <section id="documents" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Văn bản nhóm"
          title="Cam kết & cách chúng tôi làm việc"
          intro="Hợp đồng thành lập nhóm, quy tắc chung và kế hoạch giao tiếp của nhóm."
        />
        {items.length === 0 ? (
          <EmptyState title="Văn bản nhóm đang được cập nhật" />
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((d) => {
              const Icon = ICONS[d.doc_type] ?? ClipboardList;
              return (
                <li key={d.id} className="flex flex-col rounded-[1.5rem] border border-beige/70 bg-white/70 p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand text-ember">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="mt-5 text-[11px] font-semibold tracking-[0.18em] text-ember uppercase">
                    {documentTypeLabel(d.doc_type)}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-charcoal">{d.title}</h3>
                  {d.summary && <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-muted">{d.summary}</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {d.content && (
                      <Button
                        size="sm"
                        variant="secondary"
                        icon={<BookOpen className="h-3.5 w-3.5" />}
                        onClick={() => setReading(d)}
                      >
                        Đọc nội dung
                      </Button>
                    )}
                    {d.file_url && (
                      <a
                        href={d.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClass('primary', 'sm')}
                      >
                        Mở tệp đính kèm <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Modal
        open={Boolean(reading)}
        onClose={() => setReading(null)}
        title={reading?.title ?? ''}
        size="lg"
        footer={
          <>
            {reading?.file_url && (
              <a href={reading.file_url} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary', 'md')}>
                Mở tệp đính kèm <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
            <Button onClick={() => setReading(null)}>Đóng</Button>
          </>
        }
      >
        {reading && (
          <article>
            <p className="text-xs font-semibold tracking-[0.18em] text-ember uppercase">{documentTypeLabel(reading.doc_type)}</p>
            <div className="mt-4 text-[15px] leading-relaxed whitespace-pre-line text-ink">{reading.content}</div>
          </article>
        )}
      </Modal>
    </section>
  );
}
