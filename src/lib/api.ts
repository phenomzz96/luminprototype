import { requireSupabase } from './supabase';
import { friendlyError } from './errors';
import type { BaseRow, CollectionTable, KeyValueMap, KeyValueTable } from './types';

function fail(error: unknown): never {
  throw new Error(friendlyError(error));
}

export async function fetchCollection<T extends BaseRow>(
  table: CollectionTable,
  opts: { publishedOnly?: boolean } = {},
): Promise<T[]> {
  let query = requireSupabase()
    .from(table)
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (opts.publishedOnly) query = query.eq('published', true);
  const { data, error } = await query;
  if (error) fail(error);
  return (data ?? []) as T[];
}

export async function createItem<T extends BaseRow>(
  table: CollectionTable,
  values: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await requireSupabase().from(table).insert(values).select().single();
  if (error) fail(error);
  return data as T;
}

export async function updateItem<T extends BaseRow>(
  table: CollectionTable,
  id: string,
  values: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await requireSupabase()
    .from(table)
    .update(values)
    .eq('id', id)
    .select()
    .single();
  if (error) fail(error);
  return data as T;
}

export async function deleteItem(table: CollectionTable, id: string): Promise<void> {
  const { error } = await requireSupabase().from(table).delete().eq('id', id);
  if (error) fail(error);
}

/** Lưu thứ tự hiển thị mới (chỉ cập nhật những dòng thay đổi). */
export async function saveOrder(
  table: CollectionTable,
  changes: Array<{ id: string; display_order: number }>,
): Promise<void> {
  const sb = requireSupabase();
  const results = await Promise.all(
    changes.map((c) => sb.from(table).update({ display_order: c.display_order }).eq('id', c.id)),
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) fail(failed.error);
}

export async function fetchKeyValues(table: KeyValueTable): Promise<KeyValueMap> {
  const { data, error } = await requireSupabase().from(table).select('key, value');
  if (error) fail(error);
  const map: KeyValueMap = {};
  for (const row of (data ?? []) as Array<{ key: string; value: string | null }>) {
    map[row.key] = row.value ?? '';
  }
  return map;
}

export async function saveKeyValues(table: KeyValueTable, values: KeyValueMap): Promise<void> {
  const rows = Object.entries(values).map(([key, value]) => ({ key, value: value ?? '' }));
  if (!rows.length) return;
  const { error } = await requireSupabase().from(table).upsert(rows, { onConflict: 'key' });
  if (error) fail(error);
}
