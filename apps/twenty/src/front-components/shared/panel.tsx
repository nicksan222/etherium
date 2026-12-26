import type { CSSProperties, ReactNode } from 'react';
import { useSelectedRecordIds } from 'twenty-sdk/front-component';

import { color, panelStyle } from './theme';
import { useLoaded } from './use-loaded';

const buttonStyle: CSSProperties = {
  display: 'block',
  marginTop: 16,
  padding: 0,
  border: 0,
  background: 'transparent',
  color: color.muted,
  font: 'inherit',
  cursor: 'pointer'
};

type PanelProps<T> = {
  /** Declared outside the component, so it stays the same between two renders. */
  load: (recordId: string) => Promise<T>;
  children: (value: T) => ReactNode;
};

/**
 * The frame of what we add to a record page: it loads, says if that failed, then shows. Nothing
 * tells it when the records change, so a button reads them again.
 */
export function Panel<T>({ load, children }: PanelProps<T>) {
  const [recordId] = useSelectedRecordIds();
  const [loaded, reload] = useLoaded(recordId, load);

  return (
    <div style={panelStyle}>
      {loaded.status === 'READY' ? (
        children(loaded.value)
      ) : (
        <output>{loaded.status === 'LOADING' ? 'Caricamento…' : loaded.message}</output>
      )}
      <button type="button" onClick={reload} style={buttonStyle}>
        Aggiorna
      </button>
    </div>
  );
}
