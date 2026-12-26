import { CoreApiClient } from 'twenty-client-sdk/core';

import type { Actor } from '../domain/actor';

type Entry = {
  idempotencyKey: string;
  command: string;
  actor: Actor;
  subject: { type: string; id: string };
  deleteAfter: string;
};

type Status = 'STARTED' | 'DONE' | 'FAILED';

type Outcome = { status: 'DONE' | 'FAILED'; errorCode: string | null; finishedAt: Date };

export type ActionLogRepository = {
  /** Takes the key, or returns the entry that already has it. */
  start(entry: Entry): Promise<{ id: string } | { existing: { status: Status; startedAt: Date } }>;
  finish(id: string, outcome: Outcome): Promise<void>;
};

/** Only the app may write here: the object refuses people and API keys, administrators included. */
export function actionLogRepository(
  client = new CoreApiClient({ runAs: 'application' })
): ActionLogRepository {
  return {
    async start({ actor, subject, ...entry }) {
      const data = {
        ...entry,
        actorKind: actor.kind,
        actorMemberId: actor.kind === 'MEMBER' ? actor.memberId : null,
        subjectType: subject.type,
        subjectId: subject.id,
        status: 'STARTED'
      } as const;

      try {
        const { createActionLog } = await client.mutation({
          createActionLog: { __args: { data }, id: true }
        });

        return { id: createActionLog!.id };
      } catch (error) {
        // Twenty gives a duplicate the same code as any wrong input, so look the key up instead.
        const existing = await find(client, entry.idempotencyKey);

        if (!existing) throw error;

        return { existing };
      }
    },
    async finish(id, { finishedAt, ...outcome }) {
      const data = { ...outcome, finishedAt: finishedAt.toISOString() };

      await client.mutation({ updateActionLog: { __args: { id, data }, id: true } });
    }
  };
}

async function find(client: CoreApiClient, idempotencyKey: string) {
  const { actionLogs } = await client.query({
    actionLogs: {
      __args: { filter: { idempotencyKey: { eq: idempotencyKey } }, first: 1 },
      edges: { node: { status: true, createdAt: true } }
    }
  });
  const node = actionLogs?.edges[0]?.node;

  return node && { status: node.status as Status, startedAt: new Date(node.createdAt!) };
}
