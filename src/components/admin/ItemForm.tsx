import { useEffect, useState, type FormEvent } from 'react';
import { Save } from 'lucide-react';
import { createItem, fetchCollection, updateItem } from '../../lib/api';
import { friendlyError } from '../../lib/errors';
import { FEATURE_ICONS } from '../../lib/icons';
import { removeFiles, uploadFile } from '../../lib/storage';
import { parseYouTubeId } from '../../lib/youtube';
import type { BaseRow, CollectionTable, TeamMember } from '../../lib/types';
import { useToast } from '../../context/ToastContext';
import { Button } from '../ui/Button';
import { SelectField, TextField, Toggle } from '../ui/Field';
import { MediaPicker } from '../ui/MediaPicker';
import { Modal } from '../ui/Modal';
import { VideoPlayer } from '../public/VideoPlayer';
import { isShown, isValidEmail, isValidHttpUrl, str, type FieldDef, type FormValues } from './fields';

interface Props<T extends BaseRow> {
  table: CollectionTable;
  itemNoun: string;
  fields: FieldDef[];
  /** null = thêm mới */
  item: T | null;
  defaults: FormValues;
  nextOrder: number;
  onClose: () => void;
  onSaved: (saved: T, isNew: boolean) => void;
}

export function ItemForm<T extends BaseRow>({
  table,
  itemNoun,
  fields,
  item,
  defaults,
  nextOrder,
  onClose,
  onSaved,
}: Props<T>) {
  const toast = useToast();
  const isNew = item === null;
  const [values, setValues] = useState<FormValues>(() => ({
    published: true,
    ...defaults,
    ...(item as unknown as FormValues | null),
  }));
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [removed, setRemoved] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [members, setMembers] = useState<TeamMember[] | null>(null);
  const needsMembers = fields.some((f) => f.type === 'member');

  useEffect(() => {
    if (!needsMembers) return;
    fetchCollection<TeamMember>('team_members')
      .then(setMembers)
      .catch(() => setMembers([]));
  }, [needsMembers]);

  const set = (name: string, value: unknown) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const next = { ...e };
      delete next[name];
      return next;
    });
  };

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};
    for (const f of fields) {
      if (!isShown(f, values)) continue;
      if (f.type === 'media') {
        const has = Boolean(files[f.name]) || (Boolean(values[f.urlKey]) && !removed[f.name]);
        if (f.required && !has) errs[f.name] = `Vui lòng chọn ${f.kind === 'image' ? 'ảnh' : f.kind === 'document' ? 'tệp' : 'video'}.`;
        continue;
      }
      const v = str(values[f.name]).trim();
      if (f.required && !v) {
        errs[f.name] = 'Trường này là bắt buộc.';
        continue;
      }
      if (!v) continue;
      if (f.type === 'youtube' && !parseYouTubeId(v))
        errs[f.name] = 'Link YouTube không hợp lệ. Ví dụ: https://www.youtube.com/watch?v=… hoặc https://youtu.be/…';
      if (f.type === 'url' && !isValidHttpUrl(v)) errs[f.name] = 'Link phải bắt đầu bằng http:// hoặc https://';
      if (f.type === 'email' && !isValidEmail(v)) errs[f.name] = 'Email không hợp lệ.';
    }
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      setFormError('Vui lòng kiểm tra lại các trường được đánh dấu.');
      return;
    }

    setSaving(true);
    const uploaded: string[] = [];
    const toDelete: string[] = [];
    const original = (item ?? {}) as unknown as FormValues;

    try {
      const payload: FormValues = { published: Boolean(values.published) };

      for (const f of fields) {
        const shown = isShown(f, values);
        if (f.type === 'media') {
          const oldPath = str(original[f.pathKey]) || null;
          const file = files[f.name];
          if (!shown || (removed[f.name] && !file)) {
            payload[f.urlKey] = null;
            payload[f.pathKey] = null;
            if (oldPath) toDelete.push(oldPath);
          } else if (file) {
            setProgress((p) => ({ ...p, [f.name]: 0 }));
            const res = await uploadFile(file, f.folder, f.kind, (pct) =>
              setProgress((p) => ({ ...p, [f.name]: pct })),
            );
            uploaded.push(res.path);
            payload[f.urlKey] = res.publicUrl;
            payload[f.pathKey] = res.path;
            if (oldPath) toDelete.push(oldPath);
          } else {
            payload[f.urlKey] = values[f.urlKey] ?? null;
            payload[f.pathKey] = values[f.pathKey] ?? null;
          }
        } else if (f.type === 'youtube') {
          const url = shown ? str(values[f.name]).trim() : '';
          payload[f.name] = url || null;
          payload[f.idKey] = url ? parseYouTubeId(url) : null;
        } else if (f.type === 'icon' || f.type === 'select' || f.type === 'member') {
          payload[f.name] = shown ? str(values[f.name]) || null : null;
        } else {
          const v = shown ? str(values[f.name]).trim() : '';
          payload[f.name] = v ? v : f.nullable ? null : '';
        }
      }

      if (isNew) payload.display_order = nextOrder;

      const saved = isNew
        ? await createItem<T>(table, payload)
        : await updateItem<T>(table, (item as T).id, payload);

      await removeFiles(toDelete);
      toast.success(isNew ? `Đã thêm ${itemNoun} mới.` : `Đã lưu thay đổi cho ${itemNoun}.`);
      onSaved(saved, isNew);
    } catch (err) {
      await removeFiles(uploaded);
      const msg = friendlyError(err);
      setFormError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
      setProgress({});
    }
  }

  const formId = `form-${table}`;

  return (
    <Modal
      open
      onClose={onClose}
      locked={saving}
      title={isNew ? `Thêm ${itemNoun}` : `Chỉnh sửa ${itemNoun}`}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Hủy
          </Button>
          <Button type="submit" form={formId} loading={saving} icon={<Save className="h-4 w-4" />}>
            {saving ? 'Đang lưu…' : isNew ? 'Thêm mới' : 'Lưu thay đổi'}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          if (!isShown(f, values)) return null;
          const wide = f.wide || f.type === 'textarea' || f.type === 'media' || f.type === 'youtube';
          return (
            <div key={f.name} className={wide ? 'sm:col-span-2' : ''}>
              {renderField(f)}
            </div>
          );
        })}

        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 sm:col-span-2">
          <Toggle
            checked={Boolean(values.published)}
            onChange={(v) => set('published', v)}
            label={values.published ? 'Đang xuất bản' : 'Bản nháp (đang ẩn)'}
            description="Chỉ nội dung đã xuất bản mới hiển thị trên website công khai."
          />
        </div>

        {formError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2" role="alert">
            {formError}
          </p>
        )}
      </form>
    </Modal>
  );

  function renderField(f: FieldDef) {
    const error = errors[f.name] ?? null;
    switch (f.type) {
      case 'text':
      case 'textarea':
      case 'url':
      case 'email':
        return (
          <TextField
            label={f.label}
            required={f.required}
            hint={f.hint}
            error={error}
            placeholder={f.placeholder}
            multiline={f.type === 'textarea'}
            rows={f.rows}
            type={f.type === 'textarea' ? 'text' : f.type}
            value={str(values[f.name])}
            onChange={(v) => set(f.name, v)}
          />
        );
      case 'select':
        return (
          <SelectField
            label={f.label}
            required={f.required}
            hint={f.hint}
            error={error}
            options={f.options}
            value={str(values[f.name])}
            onChange={(v) => set(f.name, v)}
          />
        );
      case 'icon':
        return (
          <SelectField
            label={f.label}
            hint={f.hint}
            options={[
              { value: '', label: '— Không dùng biểu tượng —' },
              ...Object.entries(FEATURE_ICONS).map(([value, { label }]) => ({ value, label })),
            ]}
            value={str(values[f.name])}
            onChange={(v) => set(f.name, v)}
          />
        );
      case 'media':
        return (
          <MediaPicker
            kind={f.kind}
            label={f.label}
            required={f.required}
            hint={f.hint}
            aspect={f.aspect}
            currentUrl={str(values[f.urlKey]) || null}
            file={files[f.name] ?? null}
            removed={Boolean(removed[f.name])}
            onFile={(file) => {
              setFiles((s) => ({ ...s, [f.name]: file }));
              set(f.name, undefined);
            }}
            onRemove={() => setRemoved((s) => ({ ...s, [f.name]: true }))}
            progress={progress[f.name] ?? null}
            error={error}
          />
        );
      case 'member':
        return (
          <SelectField
            label={f.label}
            hint={f.hint ?? (members === null ? 'Đang tải danh sách thành viên…' : undefined)}
            options={[
              { value: '', label: '— Không gắn với thành viên nào —' },
              ...(members ?? []).map((m) => ({ value: m.id, label: m.full_name + (m.published ? '' : ' (đang ẩn)') })),
            ]}
            value={str(values[f.name])}
            onChange={(v) => set(f.name, v)}
          />
        );
      case 'youtube': {
        const url = str(values[f.name]);
        const id = parseYouTubeId(url);
        return (
          <div className="space-y-3">
            <TextField
              label={f.label}
              required={f.required}
              hint={f.hint}
              error={error}
              type="url"
              placeholder="https://www.youtube.com/watch?v=…"
              value={url}
              onChange={(v) => set(f.name, v)}
            />
            {url.trim() &&
              (id ? (
                <div className="overflow-hidden rounded-xl border border-stone-200">
                  <VideoPlayer
                    video={{ title: 'Xem trước', source_type: 'youtube', youtube_id: id, youtube_url: url, video_url: null }}
                  />
                  <p className="bg-stone-50 px-3 py-2 text-xs text-muted">
                    Đã nhận diện video ID: <code className="font-mono text-charcoal">{id}</code>
                  </p>
                </div>
              ) : (
                <p className="text-xs text-amber-700">Chưa nhận diện được video từ link này.</p>
              ))}
          </div>
        );
      }
    }
  }
}
