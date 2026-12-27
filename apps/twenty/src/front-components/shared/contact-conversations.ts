import { readConversations } from './conversations';
import { equals, readRecord, readRecords } from './records';

type Venue = { managerCompanyId: string | null; managerPersonId: string | null };

type Supplier = { companyId: string | null; personId: string | null };

export async function readVenueConversations(venueId: string) {
  const venue = await readRecord<Venue>('venues', venueId);

  return readContactConversations(venue?.managerCompanyId, venue?.managerPersonId);
}

export async function readSupplierConversations(supplierId: string) {
  const supplier = await readRecord<Supplier>('suppliers', supplierId);

  return readContactConversations(supplier?.companyId, supplier?.personId);
}

/** Includes everyone who works at the company, because any of them may have answered. */
async function readContactConversations(companyId?: string | null, personId?: string | null) {
  const colleagues = companyId
    ? await readRecords<{ id: string }>('people', { filter: equals('companyId', companyId) })
    : [];

  return readConversations({
    companies: companyId ? [companyId] : [],
    people: [...(personId ? [personId] : []), ...colleagues.map(({ id }) => id)]
  });
}
