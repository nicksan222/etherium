export type Layout = 'THEATRE' | 'BANQUET' | 'COCKTAIL' | 'DANCE' | 'CLASSROOM';

export type Capacity = {
  layout: Layout;
  maxPeople: number;
  sourceUrl: string | null;
  verifiedAt: string | null;
};

/** A capacity of another layout, or one without a source, says nothing: the answer is `UNKNOWN`. */
export function checkCapacity({
  people,
  layout,
  capacities
}: {
  people: number;
  layout: Layout;
  capacities: Capacity[];
}): 'FITS' | 'TOO_MANY' | 'UNKNOWN' {
  const capacity = capacities.find((item) => item.layout === layout && item.sourceUrl?.trim());

  if (!capacity) return 'UNKNOWN';

  return people <= capacity.maxPeople ? 'FITS' : 'TOO_MANY';
}
