import type { CSSProperties } from 'react';

/** Twenty's own CSS variables, which already follow the light or dark theme of the person. */
export const color = {
  text: 'var(--t-font-color-primary)',
  muted: 'var(--t-font-color-tertiary)',
  border: 'var(--t-border-color-medium)',
  danger: 'var(--t-font-color-danger)'
};

export const panelStyle: CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  padding: 16,
  color: color.text,
  fontFamily: 'var(--t-font-family, inherit)',
  fontSize: 13,
  lineHeight: 1.5,
  overflowWrap: 'anywhere'
};

export const listStyle: CSSProperties = { margin: 0, padding: 0, listStyle: 'none' };

export const rowStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: '0 16px',
  padding: '8px 0',
  borderBottom: `1px solid ${color.border}`
};
