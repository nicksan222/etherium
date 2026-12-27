import { expect, test } from 'vite-plus/test';

import type { FoundVenue } from './venue-search';
import { checkSources, readPage } from './venue-source';
import type { WebPage } from './venue-source';

const villa: FoundVenue = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: '',
  description: '',
  sourceUrl: 'https://villa.test/',
  capacity: { people: 1200, sourceUrl: 'https://villa.test/sale' },
  zoneKey: null,
  contacts: null
};

const padding = 'Un luogo per ricevimenti immerso nel verde. '.repeat(6);

const opened = (text: string): WebPage => ({ status: 'OPENED', text: `${text} ${padding}` });

const check = (home: WebPage, rooms: WebPage = opened('Fino a 1.200 ospiti')) =>
  checkSources(villa, (url) => (url === villa.sourceUrl ? home : rooms));

test('keeps what the pages say', () => {
  expect(check(opened('Benvenuti a VILLA «Esempio»'))).toEqual({ ...villa, isSourceChecked: true });
});

test('drops a venue whose page does not exist or names another place', () => {
  expect(check({ status: 'MISSING' })).toBeUndefined();
  expect(check(opened('Benvenuti a Villa Altra'))).toBeUndefined();
  // Part of a longer word is another name.
  expect(check(opened('Villaggio Esempio'))).toBeUndefined();
});

test('keeps a venue whose page refuses us, and says so', () => {
  expect(check({ status: 'UNREADABLE' })).toMatchObject({ isSourceChecked: false });
});

test('a page that a browser must fill in first cannot be read', () => {
  expect(check({ status: 'OPENED', text: 'Loading' })).toMatchObject({ isSourceChecked: false });
});

test.each(['Fino a 1200 ospiti', 'Fino a 1 200 ospiti', 'Fino a 1’200 ospiti'])(
  'finds the capacity in %j',
  (text) => {
    expect(check(opened('Villa Esempio'), opened(text))?.capacity).toEqual(villa.capacity);
  }
);

test('leaves out a capacity its page does not say, or that cannot be checked', () => {
  const home = opened('Villa Esempio');

  expect(check(home, opened('Fino a 11200 ospiti'))?.capacity).toBeNull();
  expect(check(home, { status: 'MISSING' })?.capacity).toBeNull();
  expect(check(home, { status: 'UNREADABLE' })?.capacity).toBeNull();
  expect(checkSources({ ...villa, capacity: null }, () => home)?.capacity).toBeNull();
});

test('keeps each contact only when its page says it', () => {
  const contacts = {
    email: 'info@villa.test',
    phone: '035123456',
    sourceUrl: 'https://villa.test/contatti'
  };
  const checked = (page: WebPage) =>
    checkSources({ ...villa, contacts }, (url) =>
      url === contacts.sourceUrl ? page : opened('Villa Esempio')
    )?.contacts;

  expect(checked(opened('info@villa.test, tel. 035 123456'))).toEqual(contacts);
  expect(checked(opened('Tel. 035 123456'))).toEqual({ ...contacts, email: '' });
  expect(checked(opened('Scrivi a info@villa.test'))).toEqual({ ...contacts, phone: '' });
  expect(checked(opened('Contatti'))).toBeNull();
  expect(checked({ status: 'UNREADABLE' })).toBeNull();
});

test('reads the contacts behind a link', () => {
  expect(
    readPage(
      '<a class="b" href="mailto:info@villa.test?subject=Ciao">Scrivi</a><a href=\'tel:035123456\'>'
    )
  ).toBe('info@villa.test Scrivi 035123456');
});

test('reads the words of a page, its title and its description', () => {
  const html = `
    <html><head><title>Villa&nbsp;Esempio</title>
    <meta name="description" content="Sale per 120 ospiti">
    <script>const hidden = 'Villa Altra';</script><style>.a{color:red}</style></head>
    <body><!-- bozza --><h1>L&#39;evento &amp; la festa</h1><p>Citt&#xE0;</p>
    <p>&sconosciuto; &#99999999;</p></body></html>`;

  expect(readPage(html)).toBe(
    "Villa Esempio Sale per 120 ospiti L'evento & la festa Città &sconosciuto;"
  );
});
