import { expect, test } from 'vite-plus/test';

import type { ZoneRepository } from '../repositories/zone';
import { addItalianZones } from './add-italian-zones';

function inMemoryZones(keys: string[] = []): Pick<ZoneRepository, 'findSourceKeys' | 'create'> {
  return {
    findSourceKeys: async () => keys,
    async create(zones) {
      keys.push(...zones.map(({ sourceKey }) => sourceKey));
    }
  };
}

test('adds every zone once', async () => {
  const zones = inMemoryZones();

  expect(await addItalianZones(zones)).toEqual({ added: 440 });
  expect(await addItalianZones(zones)).toEqual({ added: 0 });
});

test('completes an attempt that stopped halfway', async () => {
  expect(await addItalianZones(inMemoryZones(['IT-CO-N', 'IT-CO-S']))).toEqual({ added: 438 });
});
