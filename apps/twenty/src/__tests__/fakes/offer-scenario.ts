import type { SentOffer } from 'src/domain/acceptance';
import type { CurrentOffer, OfferRepository } from 'src/repositories/offer';
import type { SentOfferRepository } from 'src/repositories/sent-offer';

import { inMemoryActionLog } from './in-memory-action-log';
import { inMemoryApprovals } from './in-memory-approvals';

type Copy = SentOffer & { id: string; html: string } & Record<string, unknown>;

const euros = (cents: number) => ({ amountMicros: `${cents}0000`, currencyCode: 'EUR' }) as const;

/** The wedding of the plan: 95 guests at 82.50 euros and a setup of 1,200, before VAT. */
export function offerScenario() {
  const current: CurrentOffer = {
    offer: {
      id: 'offer-1',
      name: 'Matrimonio Rossi',
      version: 1,
      validUntil: '2027-03-31',
      terms: 'Caparra del 30%'
    },
    status: 'DRAFT',
    opportunityId: 'opportunity-1',
    recipient: 'giulia@example.com',
    lines: [
      {
        description: 'Banchetto',
        quantity: '95',
        unitPrice: euros(8250),
        vatRate: '10',
        position: 0
      },
      {
        description: 'Allestimento',
        quantity: '1',
        unitPrice: euros(120_000),
        vatRate: '22',
        position: 1
      }
    ]
  };
  const copies: Copy[] = [];
  const uploads: string[] = [];

  const offers: OfferRepository = {
    find: async (id) => (id === current.offer.id ? structuredClone(current) : undefined),
    async update(_id, { status, version }) {
      current.status = status;
      current.offer.version = version ?? current.offer.version;
    }
  };

  const sentOffers: SentOfferRepository = {
    async uploadDocument(html, label) {
      return { fileId: `file-${uploads.push(html)}`, label };
    },
    async create({ snapshot, document, ...copy }) {
      const id = `sent-${copies.length + 1}`;
      const { version, validUntil } = snapshot;
      const html = uploads[Number(document.fileId.replace('file-', '')) - 1]!;

      copies.push({
        ...copy,
        id,
        html,
        snapshot: structuredClone(snapshot),
        version,
        validUntil,
        latestVersion: version,
        acceptedAt: null
      });

      return { id, created: true };
    },
    async find(id) {
      const copy = copies.find((candidate) => candidate.id === id);

      return (
        copy && {
          sentOffer: { ...copy, latestVersion: current.offer.version },
          opportunityId: current.opportunityId
        }
      );
    },
    findCopy: async (_offerId, version) => copies.find((copy) => copy.version === version),
    async accept(id, acceptance) {
      Object.assign(
        copies.find((copy) => copy.id === id)!,
        acceptance
      );
    }
  };

  return {
    current,
    copies,
    uploads,
    actor: { kind: 'MEMBER', memberId: 'member-1' } as const,
    now: new Date('2027-02-01T09:00:00Z'),
    offers,
    sentOffers,
    approvals: inMemoryApprovals(),
    actionLog: inMemoryActionLog(),
    rights: { canApproveOffers: async () => true }
  };
}
