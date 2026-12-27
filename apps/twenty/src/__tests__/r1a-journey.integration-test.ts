import { createOffer, seedDemo } from 'scripts/seed-demo';
import { CoreApiClient } from 'twenty-client-sdk/core';
import { beforeAll, expect, test } from 'vite-plus/test';

import { callRoute, giveRole, graphql, letApprove, signIn } from './people';

let demo: Awaited<ReturnType<typeof seedDemo>>;

let seller: string;

let approver: string;

beforeAll(async () => {
  demo = await seedDemo(new CoreApiClient());
  await letApprove('jony.ive');
  [seller, approver] = await Promise.all([signIn('jane.austen'), signIn('jony.ive')]);
});

async function press(route: string, body: object, token = seller) {
  const answer = await callRoute(route, body, token);

  expect(answer, JSON.stringify(answer.body)).toMatchObject({ status: 200 });

  return answer.body ?? {};
}

/** Takes an offer from draft to accepted, with one person who sells and another who approves. */
async function sellOffer(offerId: string): Promise<string> {
  const { approvalId } = await press('request-offer-approval', { recordId: offerId });

  await press('approve', { recordId: approvalId }, approver);

  const { sentOfferId } = await press('freeze-offer', { recordId: offerId });

  await press('accept-offer', {
    recordId: sentOfferId,
    acceptedByName: 'Giulia Esempio',
    evidence: 'Email del 3 maggio'
  });

  return sentOfferId;
}

const readEvent = async (id: string) =>
  (
    await graphql(
      '/graphql',
      `
        query ($id: UUID!) {
          eventProjects(filter: { id: { eq: $id } }) {
            edges {
              node {
                name
                eventDate
                expectedGuests
                eventType
                eventRoles {
                  edges {
                    node {
                      part
                      personId
                    }
                  }
                }
                opportunities {
                  edges {
                    node {
                      id
                    }
                  }
                }
                tasks(orderBy: [{ title: AscNullsLast }]) {
                  edges {
                    node {
                      title
                      dueAt
                      dependsOn {
                        title
                      }
                    }
                  }
                }
                budgetLines(orderBy: [{ name: AscNullsLast }]) {
                  edges {
                    node {
                      name
                      direction
                      plannedAmount {
                        amountMicros
                      }
                    }
                  }
                }
              }
            }
          }
        }
      `,
      { id }
    )
  ).eventProjects.edges[0].node;

type Line = { direction: string; plannedAmount: { amountMicros: number } };

const revenues = ({ budgetLines }: { budgetLines: { edges: { node: Line }[] } }) =>
  budgetLines.edges
    .filter(({ node }) => node.direction === 'REVENUE')
    .reduce((sum, { node }) => sum + node.plannedAmount.amountMicros, 0);

test('an email becomes a request once, for the person who wrote it', async () => {
  const { messages } = await graphql(
    '/graphql',
    `
      {
        messages(first: 1) {
          edges {
            node {
              id
              subject
              messageParticipants(filter: { role: { eq: FROM } }) {
                edges {
                  node {
                    personId
                  }
                }
              }
            }
          }
        }
      }
    `
  );
  const { id: recordId, subject, messageParticipants } = messages.edges[0].node;
  const clicks = await Promise.all([
    callRoute('create-opportunity-from-email', { recordId }, seller),
    callRoute('create-opportunity-from-email', { recordId }, seller)
  ]);

  expect(clicks.map(({ status }) => status).toSorted()).toEqual([200, 422]);

  const { opportunities } = await graphql(
    '/graphql',
    `
      query ($key: String!) {
        opportunities(filter: { sourceKey: { eq: $key } }) {
          edges {
            node {
              name
              pointOfContactId
              leadSource
            }
          }
        }
      }
    `,
    { key: `message:${recordId}:opportunity` }
  );

  expect(opportunities.edges).toEqual([
    {
      node: {
        name: subject,
        pointOfContactId: messageParticipants.edges[0].node.personId,
        leadSource: 'EMAIL'
      }
    }
  ]);
});

test('a wedding goes from offer to event without typing anything twice', async () => {
  const sentOfferId = await sellOffer(demo.offerId);
  const create = { recordId: sentOfferId, templateId: demo.weddingTemplateId };

  const clicks = await Promise.all([
    callRoute('create-event-from-offer', create, seller),
    callRoute('create-event-from-offer', create, seller)
  ]);

  // A double click makes one event.
  expect(clicks.map(({ status }) => status).toSorted()).toEqual([200, 422]);

  // The proof of what was sent and accepted refuses everybody, administrators included.
  await expect(
    graphql(
      '/graphql',
      `
        mutation ($id: UUID!) {
          updateSentOffer(id: $id, data: { acceptedByName: "Altra persona" }) {
            id
          }
        }
      `,
      { id: sentOfferId },
      await signIn('tim')
    )
  ).rejects.toThrow('permission');

  const { eventProjectId } = clicks.find(({ status }) => status === 200)!.body!;
  const event = await readEvent(eventProjectId);

  // Everything the event knows was written once, on the request.
  expect(event).toMatchObject({
    name: 'Matrimonio Giulia e Marco (esempio)',
    eventDate: '2099-06-13',
    expectedGuests: 95,
    eventType: 'Matrimonio',
    eventRoles: { edges: [{ node: { part: 'CLIENT', personId: expect.any(String) } }] },
    opportunities: { edges: [{ node: { id: demo.opportunityId } }] }
  });
  expect(revenues(event)).toBe(9_037_500_000);
  expect(event.budgetLines.edges).toHaveLength(4);
  expect(event.tasks.edges).toHaveLength(8);
  expect(event.tasks.edges).toContainEqual({
    node: {
      title: 'Allestimento e prove',
      dueAt: '2099-06-12T10:00:00.000Z',
      dependsOn: { title: 'Disposizione dei tavoli' }
    }
  });

  // The template again: nothing twice.
  expect(
    await press('apply-template', {
      recordId: eventProjectId,
      templateId: demo.weddingTemplateId
    })
  ).toEqual({ created: 0, existing: 10 });

  const move = { recordId: eventProjectId, newDate: '2099-06-20' };
  const { proposals } = await press('reschedule-tasks', move);

  expect(proposals).toHaveLength(8);
  expect(await readEvent(eventProjectId)).toEqual(event);

  const confirmedTaskIds = proposals.map(({ taskId }: { taskId: string }) => taskId);

  // The routes act as the person who calls: who only reads cannot move anything through them.
  await giveRole('phil.schiler', { canUpdateAllObjectRecords: false });

  const reader = await signIn('phil.schiler');
  const refused = await callRoute('reschedule-tasks', { ...move, confirmedTaskIds }, reader);

  expect(refused.status).not.toBe(200);
  expect(await readEvent(eventProjectId)).toEqual(event);

  expect(await press('reschedule-tasks', { ...move, confirmedTaskIds })).toEqual({ moved: 8 });
  expect(await readEvent(eventProjectId)).toMatchObject({ eventDate: '2099-06-20' });
});

test('a sponsor joins a company event with three sessions at the same time', async () => {
  const client = new CoreApiClient();
  const sessions = demo.spaceIds.map((spaceId, index) => ({
    name: `Sala ${index + 1}`,
    venueId: demo.venueId,
    spaceId,
    startsAt: '2099-10-01T08:00:00.000Z',
    endsAt: '2099-10-01T10:00:00.000Z'
  }));
  const { createEventProject } = await client.mutation({
    createEventProject: {
      __args: { data: { name: 'Convention (esempio)', eventDate: '2099-10-01' } },
      id: true
    }
  });
  const eventProjectId = createEventProject!.id;

  await client.mutation({
    createEventSessions: {
      __args: { data: sessions.map((session) => ({ ...session, eventProjectId })) },
      id: true
    }
  });
  await press('apply-template', { recordId: eventProjectId, templateId: demo.corporateTemplateId });

  const sellStand = async (name: string, euros: number) => {
    const { createPerson } = await client.mutation({
      createPerson: {
        __args: { data: { emails: { primaryEmail: `${crypto.randomUUID()}@example.com` } } },
        id: true
      }
    });
    const { createOpportunity } = await client.mutation({
      createOpportunity: {
        __args: { data: { name, pointOfContactId: createPerson!.id } },
        id: true
      }
    });
    const offerId = await createOffer(client, createOpportunity!.id, [
      {
        description: name,
        quantity: 1,
        unitPrice: { amountMicros: euros * 1_000_000, currencyCode: 'EUR' },
        vatRate: 'VAT_22'
      }
    ]);

    await press('create-event-from-offer', { recordId: await sellOffer(offerId), eventProjectId });

    return { node: { id: createOpportunity!.id } };
  };

  const company = await sellStand('Convention (esempio)', 30_000);
  const before = await readEvent(eventProjectId);

  const sponsor = await sellStand('Sponsor (esempio)', 2000);
  const after = await readEvent(eventProjectId);

  expect(revenues(before)).toBe(30_000_000_000);
  expect(revenues(after)).toBe(32_000_000_000);
  expect(after.budgetLines.edges).toHaveLength(before.budgetLines.edges.length + 1);
  expect(after.tasks).toEqual(before.tasks);
  expect(after.opportunities.edges).toHaveLength(2);
  expect(after.opportunities.edges).toEqual(expect.arrayContaining([company, sponsor]));
});
