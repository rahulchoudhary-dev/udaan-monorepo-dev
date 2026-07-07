'use client';

import {
  useEffect,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import type { IconComponent } from '@/constants/landing-content';
import {
  InfoIcon,
  UploadIcon,
  ImageIcon,
  CheckIcon,
  TrashIcon,
} from '@/components/landing/icons';

/* --------------------------------------------------------------- helpers */

const inputBase =
  'min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink-soft/60 focus:ring-4';
const inputOk = 'border-brand-100 focus:border-brand-500 focus:ring-brand-100';
const inputErr = 'border-red-400 focus:border-red-500 focus:ring-red-100';

function describedBy(id: string, hint?: string, error?: string) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;
}

/* ----------------------------------------------------------------- button */

type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost';

const btnBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50';

const btnVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-700 text-white shadow-lg shadow-brand-900/20 hover:bg-brand-800 focus-visible:ring-brand-300/70 disabled:hover:bg-brand-700',
  accent:
    'bg-saffron-500 text-white shadow-lg shadow-saffron-600/25 hover:bg-saffron-600 focus-visible:ring-saffron-300/70 disabled:hover:bg-saffron-500',
  outline: 'border-2 border-brand-700 text-brand-800 hover:bg-brand-50 focus-visible:ring-brand-300/70',
  ghost: 'text-brand-800 hover:bg-brand-50 focus-visible:ring-brand-300/70',
};

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...props
}: { variant?: ButtonVariant } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${btnBase} ${btnVariants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

/* ----------------------------------------------------------- info tooltip */

export function InfoHint({ text, label }: { text: string; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={label ?? 'More information'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition hover:bg-brand-200"
      >
        <InfoIcon className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute left-0 top-7 z-20 w-60 rounded-xl bg-ink px-3 py-2 text-xs font-medium leading-relaxed text-white shadow-lg"
        >
          {text}
        </span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------- field shell */

export function Field({
  id,
  label,
  required,
  hint,
  error,
  labelExtra,
  children,
  className = '',
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  labelExtra?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center gap-1.5">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
          {required && <span className="text-saffron-600"> *</span>}
        </label>
        {labelExtra}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 mb-1.5 text-xs text-ink-soft">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- inputs */

type TextInputProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  icon?: IconComponent;
  labelExtra?: ReactNode;
  rightSlot?: ReactNode;
  wrapperClassName?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'>;

export function TextInput({
  id,
  label,
  required,
  hint,
  error,
  icon: Icon,
  labelExtra,
  rightSlot,
  wrapperClassName,
  ...props
}: TextInputProps) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
      labelExtra={labelExtra}
      className={wrapperClassName}
    >
      <div className="relative">
        {Icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft">
            <Icon className="h-5 w-5" />
          </span>
        )}
        <input
          id={id}
          aria-describedby={describedBy(id, hint, error)}
          aria-invalid={error ? true : undefined}
          className={`${inputBase} ${error ? inputErr : inputOk} ${Icon ? 'pl-11' : ''} ${rightSlot ? 'pr-12' : ''}`}
          {...props}
        />
        {rightSlot && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2">{rightSlot}</span>
        )}
      </div>
    </Field>
  );
}

type TextAreaProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'>;

export function TextArea({ id, label, required, hint, error, ...props }: TextAreaProps) {
  return (
    <Field id={id} label={label} required={required} hint={hint} error={error}>
      <textarea
        id={id}
        rows={3}
        aria-describedby={describedBy(id, hint, error)}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink-soft/60 focus:ring-4 ${error ? inputErr : inputOk}`}
        {...props}
      />
    </Field>
  );
}

export function SelectField({
  id,
  label,
  required,
  hint,
  error,
  value,
  onChange,
  options,
  placeholder,
  disabled,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <Field id={id} label={label} required={required} hint={hint} error={error}>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={describedBy(id, hint, error)}
          aria-invalid={error ? true : undefined}
          className={`${inputBase} appearance-none pr-10 disabled:cursor-not-allowed disabled:bg-brand-50/50 disabled:text-ink-soft/60 ${value ? '' : 'text-ink-soft/70'} ${error ? inputErr : inputOk}`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="text-ink">
              {o.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft">
          ▾
        </span>
      </div>
    </Field>
  );
}

/* ----------------------------------------------------------- chips / cards */

export function ChipGroup({
  legend,
  hint,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  hint?: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{legend}</legend>
      {hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((o) => {
          const active = selected.includes(o.value);
          return (
            <button
              type="button"
              key={o.value}
              aria-pressed={active}
              onClick={() => onToggle(o.value)}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                active
                  ? 'bg-brand-700 text-white ring-brand-700'
                  : 'bg-white text-ink ring-brand-100 hover:bg-brand-50'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function OptionCards({
  legend,
  options,
  value,
  onSelect,
}: {
  legend: string;
  options: { value: string; label: string; Icon: IconComponent }[];
  value: string;
  onSelect: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{legend}</legend>
      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3" role="radiogroup" aria-label={legend}>
        {options.map((o) => {
          const active = value === o.value;
          const Icon = o.Icon;
          return (
            <button
              type="button"
              key={o.value}
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(o.value)}
              className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                active
                  ? 'border-brand-500 bg-brand-50 text-brand-800'
                  : 'border-brand-100 bg-white text-ink hover:bg-brand-50'
              }`}
            >
              <Icon className="h-5 w-5" />
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PerkCard({
  label,
  Icon,
  checked,
  onToggle,
}: {
  label: string;
  Icon: IconComponent;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`flex min-h-12 items-center gap-3 rounded-xl border p-3 text-left transition ${
        checked ? 'border-brand-500 bg-brand-50' : 'border-brand-100 bg-white hover:bg-brand-50'
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          checked ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <span
        className={`ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
          checked ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-200'
        }`}
      >
        {checked && <CheckIcon className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

export function CheckboxRow({
  id,
  label,
  checked,
  onChange,
  required,
  error,
}: {
  id: string;
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-brand-200 accent-brand-600"
        />
        <span className="text-sm leading-relaxed text-ink">
          {label}
          {required && <span className="text-saffron-600"> *</span>}
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1 pl-8 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- file upload */

export function FileUpload({
  id,
  label,
  hint,
  accept = 'image/*',
  fileName,
  onSelect,
  encouragedText,
}: {
  id: string;
  label: string;
  hint?: string;
  accept?: string;
  fileName: string;
  onSelect: (name: string) => void;
  encouragedText?: string;
}) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (preview) URL.revokeObjectURL(preview);
    setPreview(file.type.startsWith('image/') ? URL.createObjectURL(file) : null);
    onSelect(file.name);
  };

  const clear = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    onSelect('');
  };

  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-ink">{label}</span>
        {encouragedText && (
          <span className="rounded-full bg-saffron-100 px-2 py-0.5 text-[11px] font-bold text-saffron-700">
            {encouragedText}
          </span>
        )}
      </div>
      {hint && <p className="mb-2 text-xs text-ink-soft">{hint}</p>}

      {fileName ? (
        <div className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white p-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-brand-50 text-brand-700">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="h-full w-full object-cover" />
            ) : (
              <ImageIcon className="h-5 w-5" />
            )}
          </span>
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{fileName}</span>
          <button
            type="button"
            onClick={clear}
            aria-label="Remove file"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition hover:bg-red-50 hover:text-red-600"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-200 bg-brand-50/40 px-4 py-6 text-center transition hover:border-brand-400 hover:bg-brand-50"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-700 shadow-sm">
            <UploadIcon className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold text-brand-700">Tap to upload</span>
          <span className="text-xs text-ink-soft">JPG or PNG</span>
        </label>
      )}
      <input id={id} type="file" accept={accept} onChange={handleChange} className="sr-only" />
    </div>
  );
}
