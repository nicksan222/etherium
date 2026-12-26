import { testServer } from './server';

/** What a server answers, read freely: a wrong path fails the test that reads it. */
// oxlint-disable-next-line typescript/no-explicit-any -- each test knows the shape it asked for
type Json = Record<string, any>;

type Answer = { data?: Json; errors?: { message: string }[] };

/** The people every Twenty development image is seeded with, all with the same public password. */
export type Person = 'tim' | 'jane.austen' | 'jony.ive' | 'phil.schiler';

export async function graphql(
  path: '/graphql' | '/metadata',
  query: string,
  variables: object = {},
  token: string | null = testServer.apiKey
) {
  const response = await fetch(`${testServer.apiUrl}${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(token && { authorization: `Bearer ${token}` })
    },
    body: JSON.stringify({ query, variables })
  });
  const { data, errors } = (await response.json()) as Answer;

  if (!data || errors) throw new Error(JSON.stringify(errors));

  return data;
}

/** Signs a person in and returns their token, as the browser would. */
export async function signIn(person: Person): Promise<string> {
  const origin = testServer.apiUrl;
  const login = await graphql(
    '/metadata',
    `
      mutation ($email: String!, $origin: String!) {
        getLoginTokenFromCredentials(email: $email, password: "tim@apple.dev", origin: $origin) {
          loginToken {
            token
          }
        }
      }
    `,
    { email: `${person}@apple.dev`, origin },
    null
  );
  const session = await graphql(
    '/metadata',
    `
      mutation ($loginToken: String!, $origin: String!) {
        getAuthTokensFromLoginToken(loginToken: $loginToken, origin: $origin) {
          tokens {
            accessOrWorkspaceAgnosticToken {
              token
            }
          }
        }
      }
    `,
    { loginToken: login.getLoginTokenFromCredentials.loginToken.token, origin },
    null
  );

  return session.getAuthTokensFromLoginToken.tokens.accessOrWorkspaceAgnosticToken.token;
}

/** Calls one of our routes with a token, or as nobody. */
export async function callRoute(path: string, body: object, token?: string) {
  const response = await fetch(`${testServer.apiUrl}/s/${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(token && { authorization: `Bearer ${token}` })
    },
    body: JSON.stringify(body)
  });
  const text = await response.text();

  return { status: response.status, body: text ? (JSON.parse(text) as Json) : null };
}

/** Gives a person a role that can approve, as the administrator of a real workspace would. */
export const letApprove = (person: Person) =>
  giveRole(person, { canUpdateAllObjectRecords: true }, ['APPROVE_OFFERS']);

/** Gives a person a new role, which reads everything and does what else is asked. */
export async function giveRole(
  person: Person,
  rights: { canUpdateAllObjectRecords: boolean },
  permissionFlagKeys: string[] = []
): Promise<void> {
  const administrator = await signIn('tim');
  const { createOneRole: role } = await graphql(
    '/metadata',
    `
      mutation ($role: CreateRoleInput!) {
        createOneRole(createRoleInput: $role) {
          id
        }
      }
    `,
    {
      role: {
        ...rights,
        label: `Prova ${crypto.randomUUID()}`,
        canReadAllObjectRecords: true,
        canBeAssignedToUsers: true
      }
    },
    administrator
  );
  const { workspaceMembers } = await graphql(
    '/graphql',
    `
      query ($email: String!) {
        workspaceMembers(filter: { userEmail: { eq: $email } }) {
          edges {
            node {
              id
            }
          }
        }
      }
    `,
    { email: `${person}@apple.dev` }
  );

  await graphql(
    '/metadata',
    `
      mutation ($flags: UpsertPermissionFlagsInput!, $member: UUID!, $role: UUID!) {
        upsertPermissionFlags(upsertPermissionFlagsInput: $flags) {
          id
        }
        updateWorkspaceMemberRole(workspaceMemberId: $member, roleId: $role) {
          id
        }
      }
    `,
    {
      flags: { roleId: role.id, permissionFlagKeys },
      member: workspaceMembers.edges[0].node.id,
      role: role.id
    },
    administrator
  );
}
