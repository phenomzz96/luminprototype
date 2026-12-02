import type { UploadKind } from '../../lib/storage';

export type FormValues = Record<string, unknown>;

interface Common {
  name: string;
  label: string;
  required?: boolean;
  hint?: string;
  /** Chỉ hiện (và chỉ lưu) trường này khi điều kiện đúng */
  showIf?: (values: FormValues) => boolean;
  /** Ô rộng toàn hàng trong lưới form */
  wide?: boolean;
}

export type FieldDef =
  | (Common & {
      type: 'text' | 'textarea' | 'url' | 'email';
      placeholder?: string;
      rows?: number;
      /** Cột cho phép NULL: lưu null khi để trống */
      nullable?: boolean;
    })
  | (Common & { type: 'select'; options: Array<{ value: string; label: string }> })
  | (Common & { type: 'icon' })
  | (Common & {
      type: 'media';
      kind: UploadKind;
      urlKey: string;
      pathKey: string;
      folder: string;
      aspect?: string;
    })
  | (Common & { type: 'youtube'; idKey: string })
  /** Chọn một thành viên trong nhóm (lưu id, hoặc null nếu không chọn) */
  | (Common & { type: 'member' });

export const str = (v: unknown): string => (typeof v === 'string' ? v : v == null ? '' : String(v));

export const isShown = (f: FieldDef, values: FormValues) => !f.showIf || f.showIf(values);

export const isValidHttpUrl = (v: string) => /^https?:\/\/[^\s]+\.[^\s]+/i.test(v.trim());
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
