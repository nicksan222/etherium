import { OFFER_TOTAL_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/offer-total';
import { toMoney } from 'src/domain/currency';
import { formatMoney } from 'src/domain/format';
import { calculateOffer } from 'src/domain/offer';
import type { OfferLine, VatRate } from 'src/domain/offer';
import { defineFrontComponent } from 'twenty-sdk/define';

import { Figures } from './shared/figures';
import { Panel } from './shared/panel';
import { equals, readRecords } from './shared/records';

type Line = {
  description: string;
  quantity: number | null;
  unitPrice: Parameters<typeof toMoney>[0];
  vatRate: string | null;
};

async function load(offerId: string) {
  const records = await readRecords<Line>('offerLines', { filter: equals('offerId', offerId) });
  const lines = records.flatMap(toOfferLine);

  return { totals: calculateOffer(lines), incomplete: records.length - lines.length };
}

/** A line without a price or a VAT rate has no total yet. */
function toOfferLine({ description, quantity, unitPrice, vatRate }: Line): OfferLine[] {
  const price = toMoney(unitPrice);

  if (!price || !vatRate || quantity === null) return [];

  return [
    {
      description,
      quantity: String(quantity),
      unitPrice: price,
      vatRate: vatRate.replace('VAT_', '') as VatRate,
      position: 0
    }
  ];
}

const OfferTotal = () => (
  <Panel load={load}>
    {({ totals, incomplete }) => (
      <>
        <Figures
          rows={[
            ['Imponibile', formatMoney(totals.net)],
            ...Object.entries(totals.vatByRate).map(([rate, vat]): [string, string] => [
              `IVA ${rate}%`,
              formatMoney(vat)
            ]),
            ['Totale', formatMoney(totals.gross)]
          ]}
        />
        {incomplete > 0 && (
          <p>Righe senza quantità, prezzo o aliquota, escluse dal totale: {incomplete}.</p>
        )}
      </>
    )}
  </Panel>
);

export default defineFrontComponent({
  universalIdentifier: OFFER_TOTAL_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'offer-total',
  component: OfferTotal
});
