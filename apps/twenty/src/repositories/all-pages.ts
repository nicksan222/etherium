/** The most records Twenty returns at once. */
export const pageSize = 200;

type Page<T> = {
  edges: { node: T }[];
  pageInfo: { hasNextPage?: boolean | null; endCursor?: string | null };
};

/** Reads every page, because a missing line would change a total without anybody noticing. */
export async function readAll<T>(
  read: (after: string | undefined) => Promise<Page<T> | null | undefined>
): Promise<T[]> {
  const nodes: T[] = [];
  let after: string | undefined;

  do {
    const page = await read(after);

    nodes.push(...(page?.edges ?? []).map(({ node }) => node));
    after = page?.pageInfo.hasNextPage ? (page.pageInfo.endCursor ?? undefined) : undefined;
  } while (after);

  return nodes;
}
