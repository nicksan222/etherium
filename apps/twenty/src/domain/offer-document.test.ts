import { describe, expect, test } from 'vite-plus/test';

import type { OfferLine } from './offer';
import { buildOfferSnapshot, offerSubject, renderOfferDocument } from './offer-document';
import type { Offer } from './offer-document';

const offer: Offer = {
  id: '22222222-2222-4222-8222-222222222222',
  name: 'Matrimonio Rossi',
  version: 2,
  validUntil: '2027-06-30',
  terms: 'Acconto del 30%'
};

const hall: OfferLine = {
  description: 'Affitto sala',
  quantity: '1',
  unitPrice: { amountMicros: '1200000000', currencyCode: 'EUR' },
  vatRate: '22',
  position: 2
};

const menu: OfferLine = {
  description: 'Menu',
  quantity: '95',
  unitPrice: { amountMicros: '82500000', currencyCode: 'EUR' },
  vatRate: '10',
  position: 1
};

const snapshot = buildOfferSnapshot(offer, [hall, menu]);

const render = (changes: Partial<OfferLine>, terms = offer.terms) =>
  renderOfferDocument(buildOfferSnapshot({ ...offer, terms }, [{ ...menu, ...changes }]), 'Anna');

describe('buildOfferSnapshot', () => {
  test('copies the offer, its lines by position and the totals', () => {
    expect(snapshot).toEqual({
      offerId: offer.id,
      name: 'Matrimonio Rossi',
      version: 2,
      validUntil: '2027-06-30',
      terms: 'Acconto del 30%',
      lines: [
        {
          description: 'Menu',
          quantity: '95',
          unitPrice: menu.unitPrice,
          vatRate: '10',
          net: { amountMicros: '7837500000', currencyCode: 'EUR' }
        },
        {
          description: 'Affitto sala',
          quantity: '1',
          unitPrice: hall.unitPrice,
          vatRate: '22',
          net: hall.unitPrice
        }
      ],
      totals: {
        net: { amountMicros: '9037500000', currencyCode: 'EUR' },
        vatByRate: {
          10: { amountMicros: '783750000', currencyCode: 'EUR' },
          22: { amountMicros: '264000000', currencyCode: 'EUR' }
        },
        vat: { amountMicros: '1047750000', currencyCode: 'EUR' },
        gross: { amountMicros: '10085250000', currencyCode: 'EUR' }
      }
    });
  });

  test('leaves out everything it does not name, at any depth', () => {
    const secret = { estimatedCost: '5000000000' };
    const line = { ...menu, ...secret, unitPrice: { ...menu.unitPrice, ...secret } };
    const leaky = buildOfferSnapshot({ ...offer, ...secret }, [line, { ...hall, ...secret }]);

    expect(leaky).toEqual(snapshot);
    expect(JSON.stringify(leaky)).not.toContain('estimatedCost');
    expect(renderOfferDocument(leaky, 'Anna')).not.toMatch(/margine|estimatedCost/i);
  });
});

test('the subject to approve is the snapshot, its recipient and its gross total', () => {
  expect(offerSubject({ snapshot, recipient: 'anna@example.com' })).toEqual({
    subjectType: 'OFFER',
    subjectId: offer.id,
    recipient: 'anna@example.com',
    account: null,
    amountMicros: '10085250000',
    currency: 'EUR',
    content: snapshot
  });
});

describe('renderOfferDocument', () => {
  test('shows recipient, version, date, lines and totals the Italian way', () => {
    const html = renderOfferDocument(snapshot, 'anna@example.com');

    for (const text of [
      'anna@example.com',
      'Versione 2',
      '30/06/2027',
      '82,50 €',
      '7.837,50 €',
      '9.037,50 €',
      'IVA 10%',
      '783,75 €',
      'IVA 22%',
      '264,00 €',
      '10.085,25 €',
      'Acconto del 30%'
    ])
      expect(html).toContain(text);
  });

  test.each([
    ['0', '0,00 €'],
    ['-50000', '-0,05 €'],
    ['125000', '0,125 €'],
    ['999990000', '999,99 €'],
    ['9007199254740993000000', '9.007.199.254.740.993,00 €']
  ])('writes a price of %s micros as %s', (amountMicros, text) => {
    expect(render({ unitPrice: { amountMicros, currencyCode: 'EUR' } })).toContain(`>${text}<`);
  });

  test('writes a quantity with a decimal comma', () => {
    expect(render({ quantity: '1.5' })).toContain('>1,5<');
  });

  test('is one page of its own, ready for A4 paper', () => {
    const html = renderOfferDocument(snapshot, 'Anna');

    expect(html).toMatch(/^<!doctype html>\n<html lang="it">/);
    expect(html).toContain('<meta charset="utf-8">');
    expect(html).toContain('@media print');
    expect(html).toContain('size: A4');
    expect(html).toContain('display: table-header-group');
    expect(html).toContain('tr { break-inside: avoid; }');
    expect(html).not.toMatch(/<script|<link|<img|src=|href=|url\(|@import/i);
  });

  test('keeps 60 long descriptions with accents complete', () => {
    const description = 'Caffè, tè e pasticceria là fuori: perché no? '.repeat(12).slice(0, 500);
    const lines = Array.from({ length: 60 }, (_, index) => ({
      ...menu,
      description: `${index + 1}. ${description}`,
      position: index
    }));
    const html = renderOfferDocument(buildOfferSnapshot(offer, lines), 'Anna');

    expect(description).toHaveLength(500);
    expect(html.match(/<thead>/g)).toHaveLength(1);

    for (const line of lines) expect(html).toContain(`>${line.description}<`);
  });

  test('escapes every value a person writes', () => {
    const attack = `<script>alert("x")</script> & 'y'`;
    const escaped = '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;';
    const attacked = buildOfferSnapshot({ ...offer, name: attack, terms: attack }, [
      { ...menu, description: attack }
    ]);
    const html = renderOfferDocument(attacked, attack);

    expect(html).not.toContain('<script');
    // The name is both the title of the page and its heading.
    expect(html.split(escaped)).toHaveLength(6);
  });

  test('has no terms section when there are none', () => {
    expect(render({})).toContain('Condizioni');
    expect(render({}, '')).not.toContain('Condizioni');
  });
});
