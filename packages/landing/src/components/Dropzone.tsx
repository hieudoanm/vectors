import type { FC } from 'react';

export interface DropzoneProps {
  dragActive: boolean;
  onDrop: (e: React.DragEvent<HTMLLabelElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLLabelElement>) => void;
  onDragLeave: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Dropzone: FC<DropzoneProps> = ({
  dragActive,
  onDrop,
  onDragOver,
  onDragLeave,
  inputRef,
  onChange,
}) => (
  <label
    tabIndex={0}
    htmlFor="fileInput"
    onDrop={onDrop}
    onDragOver={onDragOver}
    onDragLeave={onDragLeave}
    className={`focus:ring-primary/30 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-14 text-center transition focus:ring-4 focus:outline-none ${
      dragActive ? 'border-primary bg-primary/10' : 'border-base-300 bg-white'
    }`}>
    <svg
      className="text-primary h-12 w-12"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 16V4m0 0L8 8m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
      />
    </svg>
    <div>
      <p className="text-lg font-semibold">
        <span className="text-primary">Click to upload</span> or drag and drop
      </p>
      <p className="text-base-content/60 mt-1 text-sm">
        PNG files only, up to 10 MB
      </p>
    </div>
    <input
      id="fileInput"
      ref={inputRef}
      type="file"
      accept="image/png,.png"
      className="sr-only"
      onChange={onChange}
    />
  </label>
);
