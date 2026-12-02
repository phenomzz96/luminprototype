import { useEffect, useId, useRef, useState, type DragEvent } from 'react';
import { ExternalLink, FileText, Film, ImagePlus, RefreshCw, Trash2, Upload } from 'lucide-react';
import { UPLOAD_RULES, formatBytes, validateFile, type UploadKind } from '../../lib/storage';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';

interface Props {
  kind: UploadKind;
  label: string;
  required?: boolean;
  hint?: string;
  /** URL tệp hiện đang lưu trong cơ sở dữ liệu */
  currentUrl: string | null;
  /** Tệp mới người dùng vừa chọn (chưa tải lên) */
  file: File | null;
  /** Người dùng đã bấm "Bỏ" tệp hiện tại */
  removed: boolean;
  onFile: (file: File | null) => void;
  onRemove: () => void;
  progress?: number | null;
  error?: string | null;
  /** Tỉ lệ khung xem trước ảnh */
  aspect?: string;
}

export function MediaPicker({
  kind,
  label,
  required,
  hint,
  currentUrl,
  file,
  removed,
  onFile,
  onRemove,
  progress,
  error,
  aspect = 'aspect-[4/3]',
}: Props) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const rule = UPLOAD_RULES[kind];

  useEffect(() => {
    if (!file) {
      setObjectUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const previewUrl = objectUrl ?? (!removed ? currentUrl : null);
  const isPdf = file ? file.type === 'application/pdf' : /\.pdf($|\?)/i.test(previewUrl ?? '');
  const uploading = typeof progress === 'number';

  const accept = (f: File | undefined) => {
    if (!f) return;
    const problem = validateFile(f, kind);
    setLocalError(problem);
    if (!problem) onFile(f);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!uploading) accept(e.dataTransfer.files?.[0]);
  };

  const shownError = localError || error;
  const noun = kind === 'image' ? 'ảnh' : kind === 'document' ? 'tệp' : 'video';

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={inputId} className="text-sm font-medium text-charcoal">
          {label}
          {required && (
            <span className="ml-0.5 text-red-600" aria-hidden>
              *
            </span>
          )}
        </label>
        <span className="text-xs text-muted">{rule.label}</span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`overflow-hidden rounded-xl border-2 border-dashed transition ${
          dragging ? 'border-amber bg-glow/10' : shownError ? 'border-red-300' : 'border-stone-300'
        }`}
      >
        {previewUrl ? (
          kind === 'document' && isPdf ? (
            <div className="flex items-center gap-3 bg-stone-50 px-4 py-5">
              <span className="flex h-12 w-10 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-600">
                <FileText className="h-6 w-6" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-charcoal">
                  {file ? file.name : decodeURIComponent((previewUrl.split('/').pop() ?? 'tep.pdf').replace(/^\d+-[a-z0-9]+-/, ''))}
                </p>
                <p className="text-xs text-muted">{file ? 'Tệp PDF mới – chưa lưu' : 'Tệp PDF đã lưu'}</p>
              </div>
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ember hover:underline"
              >
                Mở <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          ) : kind === 'image' || kind === 'document' ? (
            <div className={`relative ${aspect} max-h-72 w-full bg-stone-100`}>
              <img src={previewUrl} alt="Xem trước" className="h-full w-full object-contain" />
              {file && (
                <span className="absolute top-2 left-2 rounded-full bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium text-white">
                  Ảnh mới – chưa lưu
                </span>
              )}
            </div>
          ) : (
            <div className="relative bg-black">
              <video src={previewUrl} controls preload="metadata" className="max-h-72 w-full" />
              {file && (
                <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-charcoal">
                  Video mới – chưa lưu
                </span>
              )}
            </div>
          )
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 px-4 py-8 text-center text-sm text-muted hover:bg-stone-50"
          >
            {kind === 'image' ? (
              <ImagePlus className="h-8 w-8 text-stone-400" aria-hidden />
            ) : kind === 'document' ? (
              <FileText className="h-8 w-8 text-stone-400" aria-hidden />
            ) : (
              <Film className="h-8 w-8 text-stone-400" aria-hidden />
            )}
            <span>
              <span className="font-medium text-charcoal">Bấm để chọn {noun}</span> hoặc kéo thả tệp vào đây
            </span>
          </button>
        )}
      </div>

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={rule.accept}
        className="sr-only"
        onChange={(e) => {
          accept(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {file && (
        <p className="text-xs text-muted">
          Đã chọn: <span className="font-medium text-ink">{file.name}</span> ({formatBytes(file.size)})
        </p>
      )}

      {uploading && <ProgressBar value={progress ?? 0} label={`Đang tải ${noun} lên`} />}

      {previewUrl && !uploading && (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            icon={<RefreshCw className="h-3.5 w-3.5" />}
            onClick={() => inputRef.current?.click()}
          >
            Thay {noun} khác
          </Button>
          <Button
            size="sm"
            variant="ghost"
            icon={<Trash2 className="h-3.5 w-3.5" />}
            onClick={() => {
              setLocalError(null);
              if (file) onFile(null);
              else onRemove();
            }}
          >
            {file ? 'Hủy chọn' : `Bỏ ${noun}`}
          </Button>
        </div>
      )}
      {!previewUrl && removed && currentUrl && (
        <p className="flex items-center gap-1.5 text-xs text-amber-700">
          <Upload className="h-3.5 w-3.5" aria-hidden /> {noun[0].toUpperCase() + noun.slice(1)} hiện tại sẽ bị gỡ khi bạn lưu.
        </p>
      )}

      {hint && <p className="text-xs text-muted">{hint}</p>}
      {shownError && <p className="text-xs font-medium text-red-600">{shownError}</p>}
    </div>
  );
}
