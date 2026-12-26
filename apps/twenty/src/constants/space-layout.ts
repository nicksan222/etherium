/** The ways to set up a space, for its capacity and for a session in it. */
export const SPACE_LAYOUT_OPTIONS = [
  { value: 'THEATRE', label: 'Platea', color: 'gray' as const, position: 0 },
  { value: 'BANQUET', label: 'Banchetto', color: 'blue' as const, position: 1 },
  { value: 'COCKTAIL', label: 'Cocktail', color: 'green' as const, position: 2 },
  { value: 'DANCE', label: 'Ballo', color: 'orange' as const, position: 3 },
  { value: 'CLASSROOM', label: 'Aula', color: 'red' as const, position: 4 }
];
