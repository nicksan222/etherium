import { CoreApiClient } from 'twenty-client-sdk/core';
import { MetadataApiClient } from 'twenty-client-sdk/metadata';

type Request = { query: string; variables: unknown };

/** Options that put a server in front of a real client: it gives these answers in order. */
function scripted(answers: object[]) {
  const requests: Request[] = [];

  const options = {
    url: 'http://twenty.test/graphql',
    headers: { Authorization: 'Bearer test' },
    fetch: async (_url: unknown, init?: RequestInit) => {
      requests.push(JSON.parse(String(init?.body)) as Request);

      return Response.json(answers[requests.length - 1] ?? { errors: [{ message: 'No answer' }] });
    }
  };

  return { options, requests };
}

/** The client of the records, with each request it sent. */
export function graphqlServer(...answers: object[]) {
  const { options, requests } = scripted(answers);

  return { client: new CoreApiClient(options), requests };
}

/** The client of users, roles and schema. */
export function metadataServer(...answers: object[]) {
  const { options, requests } = scripted(answers);

  return { client: new MetadataApiClient(options), requests };
}

/** An answer with one page of records. */
export function page(objects: string, nodes: object[], endCursor: string | null = null) {
  const pageInfo = { hasNextPage: endCursor !== null, endCursor };

  return { data: { [objects]: { edges: nodes.map((node) => ({ node })), pageInfo } } };
}

/** The answer to a unique key somebody else already used. */
export const duplicate = { errors: [{ message: 'A duplicate entry was detected' }] };
