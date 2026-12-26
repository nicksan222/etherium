import type { Approval } from 'src/domain/approval';
import type { ApprovalSubject } from 'src/domain/fingerprint';
import type { ApprovalRepository } from 'src/repositories/approval';

/** Approvals kept in memory, with everything the commands wrote about them. */
export function inMemoryApprovals() {
  const records: (Approval & Record<string, unknown>)[] = [];

  const repository: ApprovalRepository = {
    async create(approval) {
      const id = `approval-${records.length + 1}`;

      records.push({ ...approval, id, status: 'REQUESTED' });

      return id;
    },
    find: async (id) => records.find((record) => record.id === id),
    findLatest: async (subjectId) =>
      records.findLast(({ subject }) => (subject as ApprovalSubject).subjectId === subjectId),
    findByFingerprint: async (fingerprint) =>
      records.filter((record) => record.fingerprint === fingerprint),
    async update(id, change) {
      Object.assign(
        records.find((record) => record.id === id)!,
        change
      );
    }
  };

  return { ...repository, records };
}
