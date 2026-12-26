import { RestApiClient } from 'twenty-client-sdk/rest';

/** The most records Twenty returns at once. */
const pageSize = 200;

type Page<T> = {
  data: Record<string, T[]>;
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};

type Query = {
  filter?: string;
  /** Also reads the records one relation away. */
  withRelations?: boolean;
};

/** Reads every record that matches, always with the permissions of the person at the screen. */
export async function readRecords<T>(
  objects: string,
  { filter, withRelations }: Query = {}
): Promise<T[]> {
  const client = new RestApiClient();
  const records: T[] = [];
  let after: string | null = null;

  do {
    const { data, pageInfo }: Page<T> = await client.get(`/rest/${objects}`, {
      query: {
        filter,
        limit: pageSize,
        depth: Number(withRelations ?? false),
        starting_after: after
      }
    });

    records.push(...(data[objects] ?? []));
    after = nextPage(pageInfo);
  } while (after);

  return records;
}

const nextPage = ({ hasNextPage, endCursor }: Page<unknown>['pageInfo']) =>
  hasNextPage ? endCursor : null;

export async function readRecord<T>(objects: string, id: string): Promise<T | undefined> {
  const [record] = await readRecords<T>(objects, { filter: equals('id', id) });

  return record;
}

export const equals = (field: string, value: string) => `${field}[eq]:"${value}"`;

/** Twenty refuses an empty list, so ask only when there is something to look for. */
export const isOneOf = (field: string, values: string[]) =>
  `${field}[in]:[${values.map((value) => `"${value}"`).join(',')}]`;
