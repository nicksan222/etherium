import type { Money } from './money';

export type Lead = {
  eventType: string | null;
  eventDate: string | null;
  expectedGuests: number | null;
  clientBudget: Money | null;
};

export type LeadField = keyof Lead;

const leadFields: readonly LeadField[] = [
  'eventType',
  'eventDate',
  'expectedGuests',
  'clientBudget'
];

/** What is still to ask the client. Zero is an answer, empty text is not. */
export function missingLeadFields(lead: Lead): LeadField[] {
  return leadFields.filter((field) => lead[field] === null || lead[field] === '');
}

/** People write their address with any capitals, and mail reaches them all the same. */
export function sameEmail(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}
