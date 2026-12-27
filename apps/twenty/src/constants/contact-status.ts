/** Where we stand with a venue or a supplier, whatever the event. */
export const CONTACT_STATUS_OPTIONS = [
  { value: 'TO_CONTACT', label: 'Da contattare', color: 'gray' as const, position: 0 },
  { value: 'CONTACTED', label: 'In contatto', color: 'blue' as const, position: 1 },
  { value: 'INTERESTED', label: 'Disponibile', color: 'green' as const, position: 2 },
  { value: 'NOT_INTERESTED', label: 'Non interessati', color: 'orange' as const, position: 3 },
  { value: 'DO_NOT_CONTACT', label: 'Non ricontattare', color: 'red' as const, position: 4 }
];
