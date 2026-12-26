import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import { color, panelStyle } from './theme';

const controlStyle: CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  marginTop: 4,
  padding: 8,
  border: `1px solid ${color.border}`,
  borderRadius: 4,
  background: 'transparent',
  color: 'inherit',
  font: 'inherit'
};

type FormProps = {
  action: string;
  isReady: boolean;
  onSubmit: () => Promise<void>;
  children: ReactNode;
};

/** A form in the side panel. While it sends, a second click does nothing. */
export function Form({ action, isReady, onSubmit, children }: FormProps) {
  const [isSending, setIsSending] = useState(false);
  const isDisabled = isSending || !isReady;

  const submit = async () => {
    setIsSending(true);
    await onSubmit().finally(() => setIsSending(false));
  };

  return (
    <div style={{ ...panelStyle, display: 'grid', gap: 16 }}>
      {children}
      <button
        type="button"
        disabled={isDisabled}
        onClick={submit}
        style={{ ...controlStyle, cursor: 'pointer', opacity: isDisabled ? 0.5 : 1 }}
      >
        {isSending ? 'Un momento…' : action}
      </button>
    </div>
  );
}

type FieldProps = { label: string; value: string; onChange: (value: string) => void };

export function TextField({
  label,
  value,
  onChange,
  type = 'text'
}: FieldProps & { type?: 'text' | 'date' }) {
  return (
    <label>
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={controlStyle}
      />
    </label>
  );
}

export function LongTextField({ label, value, onChange }: FieldProps) {
  return (
    <label>
      {label}
      <textarea
        rows={4}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={controlStyle}
      />
    </label>
  );
}

export type Option = { id: string; name: string };

export function SelectField({
  label,
  value,
  onChange,
  options
}: FieldProps & { options: Option[] }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} style={controlStyle}>
        <option value="">Scegli…</option>
        {options.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
