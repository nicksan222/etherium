import { CoreApiClient } from 'twenty-client-sdk/core';

type Request = { query: string; variables: unknown };

/** The real client in front of a server that gives these answers in order and keeps each request. */
export function graphqlServer(...answers: object[]) {
  const requests: Request[] = [];

  const client = new CoreApiClient({
    url: 'http://twenty.test/graphql',
    headers: { Authorization: 'Bearer test' },
    fetch: async (_url: unknown, init?: RequestInit) => {
      requests.push(JSON.parse(String(init?.body)) as Request);

      return Response.json(answers[requests.length - 1] ?? { errors: [{ message: 'No answer' }] });
    }
  });

  return { client, requests };
}
