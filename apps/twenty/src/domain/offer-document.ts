import type { ApprovalSubject } from './fingerprint';
import { formatDate, formatMoney } from './format';
import { multiplyMoney } from './money';
import type { Money } from './money';
import { calculateOffer } from './offer';
import type { OfferLine, OfferTotals, VatRate } from './offer';

export type Offer = {
  id: string;
  name: string;
  version: number;
  /** The last valid day, as `YYYY-MM-DD`. */
  validUntil: string;
  terms: string;
};

type SnapshotLine = {
  description: string;
  quantity: string;
  unitPrice: Money;
  vatRate: VatRate;
  net: Money;
};

/** What the client receives, frozen: the approval, the document and the acceptance all read it. */
export type OfferSnapshot = {
  offerId: string;
  name: string;
  version: number;
  validUntil: string;
  terms: string;
  lines: SnapshotLine[];
  totals: OfferTotals;
};

/** Copies field by field, so nothing else on the records, such as a cost, reaches the client. */
export function buildOfferSnapshot(offer: Offer, lines: readonly OfferLine[]): OfferSnapshot {
  return {
    offerId: offer.id,
    name: offer.name,
    version: offer.version,
    validUntil: offer.validUntil,
    terms: offer.terms,
    lines: lines.toSorted((a, b) => a.position - b.position).map(snapshotLine),
    totals: calculateOffer(lines)
  };
}

function snapshotLine({ description, quantity, unitPrice, vatRate }: OfferLine): SnapshotLine {
  const { amountMicros, currencyCode } = unitPrice;
  const price: Money = { amountMicros, currencyCode };

  return { description, quantity, unitPrice: price, vatRate, net: multiplyMoney(price, quantity) };
}

export function offerSubject({
  snapshot,
  recipient
}: {
  snapshot: OfferSnapshot;
  recipient: string;
}): ApprovalSubject {
  return {
    subjectType: 'OFFER',
    subjectId: snapshot.offerId,
    recipient,
    account: null,
    amountMicros: snapshot.totals.gross.amountMicros,
    currency: 'EUR',
    content: snapshot
  };
}

const styles = `
  @page { size: A4; margin: 18mm 15mm; }
  body { max-width: 180mm; margin: 2rem auto; padding: 0 1rem; color: #1a1a1a;
    font: 11pt/1.45 system-ui, sans-serif; overflow-wrap: anywhere; }
  h1 { margin: 0 0 0.25rem; font-size: 20pt; line-height: 1.2; }
  h2 { margin: 2rem 0 0.5rem; font-size: 12pt; break-after: avoid; }
  p { margin: 0; }
  table { width: 100%; margin-top: 1.5rem; border-collapse: collapse; }
  th, td { padding: 0.4rem 0.5rem; border-bottom: 1px solid #ccc; text-align: left;
    vertical-align: top; }
  thead { display: table-header-group; }
  thead th { border-bottom: 1.5px solid #1a1a1a; }
  tr { break-inside: avoid; }
  .number { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .totals { width: auto; min-width: 50%; margin-left: auto; break-inside: avoid; }
  .totals th { font-weight: normal; }
  .totals tr:last-child > * { border-bottom: 0; font-weight: bold; }
  .terms { white-space: pre-line; }
  @media print { body { max-width: none; margin: 0; padding: 0; } }
`;

/** Writes the offer as one page with no outside resources, for the browser to save as a PDF. */
export function renderOfferDocument(snapshot: OfferSnapshot, recipient: string): string {
  const name = escapeHtml(snapshot.name);

  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${name}</title>
<style>${styles}</style>
</head>
<body>
<h1>${name}</h1>
<p>Offerta · Versione ${snapshot.version}</p>
<p>Destinatario: ${escapeHtml(recipient)}</p>
<p>Valida fino al ${formatDate(snapshot.validUntil)}</p>
<table>
<thead><tr><th scope="col">Descrizione</th><th scope="col" class="number">Quantità</th><th scope="col" class="number">Prezzo</th><th scope="col" class="number">IVA</th><th scope="col" class="number">Importo</th></tr></thead>
<tbody>
${snapshot.lines.map(renderLine).join('\n')}
</tbody>
</table>
${renderTotals(snapshot.totals)}
${renderTerms(snapshot.terms)}
</body>
</html>
`;
}

function renderLine({ description, quantity, unitPrice, vatRate, net }: SnapshotLine): string {
  const numbers = [
    quantity.replace('.', ','),
    formatMoney(unitPrice),
    `${vatRate}%`,
    formatMoney(net)
  ];

  return `<tr><td>${escapeHtml(description)}</td>${numbers.map(numberCell).join('')}</tr>`;
}

function renderTotals({ net, vatByRate, gross }: OfferTotals): string {
  const vatRows = Object.entries(vatByRate).map(([rate, vat]) => totalRow(`IVA ${rate}%`, vat));

  return `<table class="totals">
<tbody>
${totalRow('Imponibile', net)}
${vatRows.join('\n')}
${totalRow('Totale', gross)}
</tbody>
</table>`;
}

function totalRow(label: string, amount: Money): string {
  const heading = `<th scope="row">${escapeHtml(label)}</th>`;

  return `<tr>${heading}${numberCell(formatMoney(amount))}</tr>`;
}

function renderTerms(terms: string): string {
  return terms && `<h2>Condizioni</h2>\n<p class="terms">${escapeHtml(terms)}</p>`;
}

function numberCell(text: string): string {
  return `<td class="number">${escapeHtml(text)}</td>`;
}

/** Escapes text for an element or a quoted attribute. The ampersand goes first. */
function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
