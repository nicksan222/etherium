import { italianZones } from '../domain/italian-zones';
import type { ZoneRepository } from '../repositories/zone';

/** Adds the zones that are missing. Repeating it never touches what people renamed or deleted. */
export async function addItalianZones(
  zones: Pick<ZoneRepository, 'findSourceKeys' | 'create'>
): Promise<{ added: number }> {
  const known = new Set(await zones.findSourceKeys());
  const missing = italianZones.filter(({ sourceKey }) => !known.has(sourceKey));

  await zones.create(missing);

  return { added: missing.length };
}
