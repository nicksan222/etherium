import { expect, test } from 'vite-plus/test';

import { italianZones } from './italian-zones';

const distinct = (field: keyof (typeof italianZones)[number]) =>
  new Set(italianZones.map((zone) => zone[field])).size;

test('every province has four zones of its own', () => {
  expect(italianZones).toHaveLength(440);
  expect(distinct('sourceKey')).toBe(440);
  expect(distinct('name')).toBe(440);
  expect(distinct('province')).toBe(110);
  expect(distinct('provinceCode')).toBe(110);
  expect(distinct('region')).toBe(20);
});

test('a zone says where it is', () => {
  expect(italianZones).toContainEqual({
    sourceKey: 'IT-CO-N',
    name: 'Como Nord',
    province: 'Como',
    provinceCode: 'CO',
    region: 'Lombardia'
  });
});
