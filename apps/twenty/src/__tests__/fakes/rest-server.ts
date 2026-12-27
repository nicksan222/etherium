type Records = Record<string, Record<string, unknown>[]>;

/** Answers `field[eq]:"value"` and `field[in]:["value"]`, the two filters the panels use. */
export const restServer = (records: Records) => async (input: string | URL | Request) => {
  const url = new URL(input instanceof Request ? input.url : input);
  const objects = url.pathname.split('/').at(-1)!;
  const [, field = '', values = ''] = /^(\w+)\[\w+\]:(.+)$/.exec(url.searchParams.get('filter')!)!;
  const found = records[objects]!.filter((record) =>
    [JSON.parse(values)].flat().includes(record[field])
  );

  return Response.json({
    data: { [objects]: found },
    pageInfo: { hasNextPage: false, endCursor: null }
  });
};
