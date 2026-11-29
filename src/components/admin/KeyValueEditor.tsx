import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { RefreshCw, Save } from 'lucide-react';
import { fetchKeyValues, saveKeyValues } from '../../lib/api';
import { isSampleText, type KeyFieldGroup } from '../../lib/defaults';
import { friendlyError } from '../../lib/errors';
import { removeFiles, uploadFile } from '../../lib/storage';
import type { KeyValueMap, KeyValueTable } from '../../lib/types';
import { useToast } from '../../context/ToastContext';
import { Button } from '../ui/Button';
import { TextField } from '../ui/Field';
import { MediaPicker } from '../ui/MediaPicker';
import { PageSpinner } from '../ui/Spinner';
import { Badge, ErrorState } from '../ui/States';
import { PageHeader } from './PageHeader';

interface Props {
  table: KeyValueTable;
  title: string;
  description: string;
  groups: KeyFieldGroup[];
  defaults: KeyValueMap;
  folder: string;
}

/** Form chỉnh sửa các đoạn văn bản dạng khóa – giá trị (Thông tin sản phẩm, Cài đặt). */
export function KeyValueEditor({ table, title, description, groups, defaults, folder }: Props) {
  const toast = useToast();
  const [saved, setSaved] = useState<KeyValueMap>({});
  const [values, setValues] = useState<KeyValueMap>({});
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [removed, setRemoved] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = { ...defaults, ...(await fetchKeyValues(table)) };
      setSaved(data);
      setValues(data);
      setFiles({});
      setRemoved({});
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }, [table, defaults]);

  useEffect(() => {
    void load();
  }, [load]);

  const dirty = useMemo(
    () =>
      Object.values(files).some(Boolean) ||
      Object.values(removed).some(Boolean) ||
      Object.keys(values).some((k) => (values[k] ?? '') !== (saved[k] ?? '')),
    [files, removed, values, saved],
  );

  // Cảnh báo khi rời trang mà chưa lưu
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const uploaded: string[] = [];
    const toDelete: string[] = [];
    try {
      const next: KeyValueMap = { ...values };
      for (const g of groups)
        for (const f of g.fields) {
          if (!f.image) continue;
          const urlKey = `${f.key}_url`;
          const pathKey = `${f.key}_path`;
          const oldPath = saved[pathKey];
          const file = files[f.key];
          if (file) {
            setProgress((p) => ({ ...p, [f.key]: 0 }));
            const res = await uploadFile(file, folder, 'image', (pct) => setProgress((p) => ({ ...p, [f.key]: pct })));
            uploaded.push(res.path);
            next[urlKey] = res.publicUrl;
            next[pathKey] = res.path;
            if (oldPath) toDelete.push(oldPath);
          } else if (removed[f.key]) {
            next[urlKey] = '';
            next[pathKey] = '';
            if (oldPath) toDelete.push(oldPath);
          }
        }
      // Chỉ gửi những khóa thuộc form này
      const keys = groups.flatMap((g) => g.fields.flatMap((f) => (f.image ? [`${f.key}_url`, `${f.key}_path`] : [f.key])));
      const payload: KeyValueMap = {};
      for (const k of keys) payload[k] = (next[k] ?? '').trim();
      await saveKeyValues(table, payload);
      await removeFiles(toDelete);
      setSaved(payload);
      setValues(payload);
      setFiles({});
      setRemoved({});
      toast.success('Đã lưu. Website công khai đã được cập nhật.');
    } catch (err) {
      await removeFiles(uploaded);
      toast.error(friendlyError(err));
    } finally {
      setSaving(false);
      setProgress({});
    }
  }

  if (loading) return <PageSpinner />;
  if (error)
    return (
      <>
        <PageHeader title={title} description={description} />
        <ErrorState
          message={error}
          action={
            <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" />} onClick={load}>
              Tải lại
            </Button>
          }
        />
      </>
    );

  return (
    <form onSubmit={handleSubmit} className="pb-24">
      <PageHeader title={title} description={description} />

      <div className="space-y-6">
        {groups.map((g) => (
          <fieldset key={g.id} className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <legend className="sr-only">{g.title}</legend>
            <h2 className="text-base font-semibold text-charcoal">{g.title}</h2>
            {g.description && <p className="mt-1 text-sm text-muted">{g.description}</p>}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {g.fields.map((f) =>
                f.image ? (
                  <div key={f.key} className="sm:col-span-2">
                    <MediaPicker
                      kind="image"
                      label={f.label}
                      hint={f.hint}
                      currentUrl={values[`${f.key}_url`] || null}
                      file={files[f.key] ?? null}
                      removed={Boolean(removed[f.key])}
                      onFile={(file) => setFiles((s) => ({ ...s, [f.key]: file }))}
                      onRemove={() => setRemoved((s) => ({ ...s, [f.key]: true }))}
                      progress={progress[f.key] ?? null}
                    />
                  </div>
                ) : (
                  <div key={f.key} className={f.multiline ? 'sm:col-span-2' : ''}>
                    <TextField
                      label={f.label}
                      hint={
                        isSampleText(values[f.key]) ? (
                          <Badge tone="amber">Đang là nội dung mẫu – hãy thay bằng nội dung thật</Badge>
                        ) : (
                          f.hint
                        )
                      }
                      multiline={f.multiline}
                      rows={f.multiline ? 4 : undefined}
                      value={values[f.key] ?? ''}
                      onChange={(v) => setValues((s) => ({ ...s, [f.key]: v }))}
                    />
                  </div>
                ),
              )}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-stone-200 bg-white/95 backdrop-blur lg:left-64">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <p className="text-sm text-muted" aria-live="polite">
            {saving ? 'Đang lưu…' : dirty ? 'Có thay đổi chưa lưu.' : 'Mọi thay đổi đã được lưu.'}
          </p>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={load} disabled={saving || !dirty}>
              Hoàn tác
            </Button>
            <Button type="submit" loading={saving} disabled={!dirty} icon={<Save className="h-4 w-4" />}>
              Lưu thay đổi
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
