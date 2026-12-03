import Image from 'next/image';
import type { FC } from 'react';

export interface FilePreviewProps {
  name: string;
  dataUrl: string;
  dims: { w: number; h: number };
  size: number;
  showProgress: boolean;
  progress: number;
  converting: boolean;
  hasSvg: boolean;
  onRemove: () => void;
  onConvert: () => void;
}

const fmt = (b: number) =>
  b < 1024
    ? `${b} B`
    : b < 1048576
      ? `${(b / 1024).toFixed(1)} KB`
      : `${(b / 1048576).toFixed(2)} MB`;

export const FilePreview: FC<FilePreviewProps> = ({
  name,
  dataUrl,
  dims,
  size,
  showProgress,
  progress,
  converting,
  hasSvg,
  onRemove,
  onConvert,
}) => (
  <section className="border-base-300 rounded-2xl border bg-white p-5">
    <div className="flex items-center gap-4">
      <div className="border-base-300 relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-[repeating-conic-gradient(#e5e7eb_0%_25%,transparent_0%_50%)] [background-size:16px_16px]">
        <Image
          src={dataUrl}
          alt="Selected PNG preview"
          fill
          unoptimized
          sizes="80px"
          className="object-contain"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{name}</p>
        <p className="text-base-content/60 text-sm">
          {dims.w} × {dims.h}px · {fmt(size)}
        </p>
      </div>
      <button
        onClick={onRemove}
        className="text-base-content/60 hover:bg-base-200 rounded-lg px-3 py-2 text-sm"
        aria-label="Remove file">
        Remove
      </button>
    </div>
    {showProgress && (
      <div className="mt-5">
        <div className="text-base-content/60 mb-1 flex justify-between text-xs">
          <span>Converting…</span>
          <span>{progress}%</span>
        </div>
        <div className="bg-base-300 h-2 w-full overflow-hidden rounded-full">
          <div
            className="bg-primary h-full rounded-full transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    )}
    <button
      onClick={onConvert}
      disabled={converting}
      className="btn btn-primary mt-5 w-full">
      {converting ? 'Converting…' : hasSvg ? 'Convert again' : 'Convert to SVG'}
    </button>
  </section>
);
