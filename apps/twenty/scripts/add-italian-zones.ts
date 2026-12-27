/**
 * Adds the zones of every Italian province to the workspace of `TWENTY_API_URL`. The deploy runs
 * it after each install: `twenty app apply` skips the install hooks of an app.
 */
import { addItalianZones } from '../src/commands/add-italian-zones';
import { zoneRepository } from '../src/repositories/zone';

const { added } = await addItalianZones(zoneRepository());

console.log(`${added} zones added.`);
