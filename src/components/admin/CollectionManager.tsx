import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, ImageOff, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { deleteItem, fetchCollection, saveOrder, updateItem } from '../../lib/api';
import { friendlyError } from '../../lib/errors';
import { removeFiles } from '../../lib/storage';
import type { BaseRow, CollectionTable } from '../../lib/types';
import { useToast } from '../../context/ToastContext';
import { Button, IconButton } from '../ui/Button';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { PageSpinner } from '../ui/Spinner';
import { Badge, EmptyState, ErrorState } from '../ui/States';
import { ItemForm } from './ItemForm';
import { PageHeader } from './PageHeader';
import type { FieldDef, FormValues } from './fields';

export interface CollectionManagerProps<T extends BaseRow> {
  table: CollectionTable;
  title: string;
  description: string;
  /** Danh từ dùng trong thông báo, vd. "tính năng", "thành viên" */
  itemNoun: string;
  fields: FieldDef[];
  defaults?: FormValues;
  getTitle: (item: T) => string;
  getSubtitle?: (item: T) => string;
  getThumb?: (item: T) => string | null;
  renderThumbFallback?: (item: T) => ReactNode;
  filter?: { label: string; getValue: (item: T) => string; options: Array<{ value: string; label: string }> };
  tip?: ReactNode;
}

export function CollectionManager<T extends BaseRow>({
  table,
  title,
  description,
  itemNoun,
  fields,
  defaults = {},
  getTitle,
  getSubtitle,
  getThumb,
  renderThumbFallback,
  filter,
  tip,
}: CollectionManagerProps<T>) {
  const toast = useToast();
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ item: T | null } | null>(null);
  const [deleting, setDeleting] = useState<T | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [filterValue, setFilterValue] = useState('all');

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await fetchCollection<T>(table));
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }, [table]);

  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(
    () => (filter && filterValue !== 'all' ? items.filter((i) => filter.getValue(i) === filterValue) : items),
    [items, filter, filterValue],
  );

  const mediaPaths = (item: T) =>
    fields
      .filter((f): f is Extract<FieldDef, { type: 'media' }> => f.type === 'media')
      .map((f) => (item as unknown as Record<string, string | null>)[f.pathKey]);

  const nextOrder = items.reduce((max, i) => Math.max(max, i.display_order), -1) + 1;
  const publishedCount = items.filter((i) => i.published).length;

  async function move(item: T, dir: -1 | 1) {
    const vIdx = visible.findIndex((i) => i.id === item.id);
    const target = visible[vIdx + dir];
    if (!target) return;
    const previous = items;
    const list = [...items];
    const a = list.findIndex((i) => i.id === item.id);
    const b = list.findIndex((i) => i.id === target.id);
    [list[a], list[b]] = [list[b], list[a]];
    const changes: Array<{ id: string; display_order: number }> = [];
    const renumbered = list.map((row, index) => {
      if (row.display_order !== index) changes.push({ id: row.id, display_order: index });
      return { ...row, display_order: index };
    });
    setItems(renumbered);
    setBusyId(item.id);
    try {
      await saveOrder(table, changes);
    } catch (err) {
      setItems(previous);
      toast.error(`Không lưu được thứ tự. ${friendlyError(err)}`);
    } finally {
      setBusyId(null);
    }
  }

  async function togglePublished(item: T) {
    setBusyId(item.id);
    try {
      const saved = await updateItem<T>(table, item.id, { published: !item.published });
      setItems((list) => list.map((i) => (i.id === item.id ? saved : i)));
      toast.success(saved.published ? `Đã xuất bản "${getTitle(saved)}".` : `Đã ẩn "${getTitle(saved)}" khỏi website.`);
    } catch (err) {
      toast.error(friendlyError(err));
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    setDeleteBusy(true);
    try {
      await deleteItem(table, deleting.id);
      await removeFiles(mediaPaths(deleting));
      setItems((list) => list.filter((i) => i.id !== deleting.id));
      toast.success(`Đã xóa "${getTitle(deleting)}".`);
      setDeleting(null);
    } catch (err) {
      toast.error(friendlyError(err));
    } finally {
      setDeleteBusy(false);
    }
  }

  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button icon={<Plus className="h-4 w-4" />} onClick={() => setEditing({ item: null })} disabled={loading || !!error}>
            Thêm {itemNoun}
          </Button>
        }
      />

      {tip && <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-900">{tip}</div>}

      {loading ? (
        <PageSpinner />
      ) : error ? (
        <ErrorState
          message={error}
          action={
            <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" />} onClick={load}>
              Tải lại
            </Button>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {items.length} mục · <span className="text-emerald-700">{publishedCount} đã xuất bản</span> ·{' '}
              <span>{items.length - publishedCount} bản nháp</span>
            </p>
            {filter && items.length > 0 && (
              <label className="flex items-center gap-2 text-sm">
                <span className="text-muted">{filter.label}:</span>
                <select
                  className="field-input w-auto py-1.5"
                  value={filterValue}
                  onChange={(e) => setFilterValue(e.target.value)}
                >
                  <option value="all">Tất cả</option>
                  {filter.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          {visible.length === 0 ? (
            <EmptyState
              title={items.length ? 'Không có mục nào khớp bộ lọc' : `Chưa có ${itemNoun} nào`}
              description={items.length ? undefined : `Bấm "Thêm ${itemNoun}" để tạo nội dung đầu tiên.`}
              action={
                !items.length && (
                  <Button icon={<Plus className="h-4 w-4" />} onClick={() => setEditing({ item: null })}>
                    Thêm {itemNoun}
                  </Button>
                )
              }
            />
          ) : (
            <ul className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
              {visible.map((item, index) => {
                const thumb = getThumb?.(item);
                const busy = busyId === item.id;
                return (
                  <li
                    key={item.id}
                    className={`flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4 ${busy ? 'opacity-60' : ''}`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                      <span className="w-6 shrink-0 text-center text-xs font-medium text-stone-400 tabular-nums">
                        {index + 1}
                      </span>
                      {(getThumb || renderThumbFallback) && (
                        <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-stone-100 text-stone-400">
                          {thumb ? (
                            <img src={thumb} alt="" className="h-full w-full object-cover" loading="lazy" />
                          ) : renderThumbFallback ? (
                            renderThumbFallback(item)
                          ) : (
                            <ImageOff className="h-5 w-5" aria-hidden />
                          )}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-charcoal">{getTitle(item)}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          {item.published ? <Badge tone="green">Đã xuất bản</Badge> : <Badge tone="amber">Bản nháp</Badge>}
                          {getSubtitle && <span className="truncate text-xs text-muted">{getSubtitle(item)}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-0.5 border-t border-stone-100 pt-2 sm:border-0 sm:pt-0">
                      <IconButton label="Di chuyển lên" onClick={() => move(item, -1)} disabled={busy || index === 0}>
                        <ArrowUp className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Di chuyển xuống"
                        onClick={() => move(item, 1)}
                        disabled={busy || index === visible.length - 1}
                      >
                        <ArrowDown className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label={item.published ? 'Ẩn khỏi website' : 'Xuất bản lên website'}
                        onClick={() => togglePublished(item)}
                        disabled={busy}
                      >
                        {item.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </IconButton>
                      <IconButton label="Chỉnh sửa" onClick={() => setEditing({ item })} disabled={busy}>
                        <Pencil className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Xóa"
                        onClick={() => setDeleting(item)}
                        disabled={busy}
                        className="hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}

      {editing && (
        <ItemForm<T>
          table={table}
          itemNoun={itemNoun}
          fields={fields}
          item={editing.item}
          defaults={defaults}
          nextOrder={nextOrder}
          onClose={() => setEditing(null)}
          onSaved={(saved, isNew) => {
            setItems((list) => (isNew ? [...list, saved] : list.map((i) => (i.id === saved.id ? saved : i))));
            setEditing(null);
          }}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title={`Xóa ${itemNoun}?`}
        message={
          deleting
            ? `Bạn chắc chắn muốn xóa "${getTitle(deleting)}"? Thao tác này không thể hoàn tác, ảnh/video đi kèm cũng sẽ bị xóa khỏi kho lưu trữ.`
            : ''
        }
        loading={deleteBusy}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
