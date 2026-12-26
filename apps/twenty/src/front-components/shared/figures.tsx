import { rowStyle } from './theme';

/** Labels on the left, numbers aligned on the right. */
export function Figures({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl style={{ margin: 0 }}>
      {rows.map(([label, value]) => (
        <div key={label} style={rowStyle}>
          <dt>{label}</dt>
          <dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
