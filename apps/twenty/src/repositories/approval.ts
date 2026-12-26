import { CoreApiClient } from 'twenty-client-sdk/core';

import type { Approval, ApprovalStatus } from '../domain/approval';
import type { ApprovalSubject } from '../domain/fingerprint';
import { pageSize } from './all-pages';

type NewApproval = {
  name: string;
  subject: ApprovalSubject;
  fingerprint: string;
  expiresAt: string;
};

type Change =
  | { status: 'VALID'; approvedAt: string; approvedByMemberId: string }
  | { status: 'USED'; usedAt: string }
  | { status: 'SUPERSEDED' };

export type ApprovalRepository = {
  create(approval: NewApproval): Promise<string>;
  find(id: string): Promise<Approval | undefined>;
  /** Every approval ever asked for this exact content. */
  findByFingerprint(fingerprint: string): Promise<Approval[]>;
  /** The most recent request about this record, whatever became of it. */
  findLatest(subjectId: string): Promise<Approval | undefined>;
  update(id: string, change: Change): Promise<void>;
};

const selection = { id: true, status: true, fingerprint: true, expiresAt: true } as const;

type Node = {
  id: string;
  status?: string | null;
  fingerprint?: string | null;
  expiresAt?: string | null;
};

/** Only the app may write here: the object refuses people and API keys, administrators included. */
export function approvalRepository(
  client = new CoreApiClient({ runAs: 'application' })
): ApprovalRepository {
  const findAll = async (
    filter: Partial<Record<'id' | 'fingerprint' | 'subjectId', { eq: string }>>
  ) => {
    const { approvals } = await client.query({
      approvals: {
        __args: { filter, orderBy: [{ createdAt: 'DescNullsLast' }], first: pageSize },
        edges: { node: selection }
      }
    });

    return (approvals?.edges ?? []).map(({ node }) => toApproval(node));
  };

  return {
    async create({ name, subject, fingerprint, expiresAt }) {
      const { createApproval } = await client.mutation({
        createApproval: {
          __args: {
            data: {
              name,
              fingerprint,
              expiresAt,
              status: 'REQUESTED',
              subjectType: subject.subjectType,
              subjectId: subject.subjectId,
              recipient: subject.recipient,
              amount: { amountMicros: subject.amountMicros, currencyCode: subject.currency }
            }
          },
          id: true
        }
      });

      return createApproval!.id;
    },
    async find(id) {
      const [approval] = await findAll({ id: { eq: id } });

      return approval;
    },
    async findLatest(subjectId) {
      const [approval] = await findAll({ subjectId: { eq: subjectId } });

      return approval;
    },
    findByFingerprint: (fingerprint) => findAll({ fingerprint: { eq: fingerprint } }),
    async update(id, data) {
      await client.mutation({ updateApproval: { __args: { id, data }, id: true } });
    }
  };
}

function toApproval({ id, status, fingerprint, expiresAt }: Node): Approval {
  return {
    id,
    status: status as ApprovalStatus,
    fingerprint: fingerprint ?? '',
    expiresAt: expiresAt ?? ''
  };
}
