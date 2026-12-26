import { CoreApiClient } from 'twenty-client-sdk/core';

import { toMoney } from '../domain/currency';
import { DomainError } from '../domain/domain-error';
import type { OfferLine, VatRate } from '../domain/offer';
import type { Offer } from '../domain/offer-document';
import { pageSize, readAll } from './all-pages';

export type OfferStatus = 'DRAFT' | 'SENT' | 'ACCEPTED' | 'SUPERSEDED';

/** An offer as it is now, with the address its client is written to. */
export type CurrentOffer = {
  offer: Omit<Offer, 'validUntil'> & { validUntil: string | null };
  status: OfferStatus;
  opportunityId: string | null;
  recipient: string | null;
  lines: OfferLine[];
};

export type OfferRepository = {
  find(id: string): Promise<CurrentOffer | undefined>;
  update(id: string, change: { status: OfferStatus; version?: number }): Promise<void>;
};

export function offerRepository(client = new CoreApiClient()): OfferRepository {
  return {
    async find(id) {
      const { offers } = await client.query({
        offers: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              id: true,
              name: true,
              version: true,
              status: true,
              validUntil: true,
              terms: true,
              opportunityId: true,
              opportunity: { pointOfContact: { emails: { primaryEmail: true } } }
            }
          }
        }
      });
      const node = offers?.edges[0]?.node;

      if (!node) return undefined;

      return {
        offer: {
          id: node.id,
          name: node.name ?? '',
          version: node.version ?? 1,
          validUntil: node.validUntil ?? null,
          terms: node.terms ?? ''
        },
        status: node.status as OfferStatus,
        opportunityId: node.opportunityId ?? null,
        recipient: node.opportunity?.pointOfContact?.emails?.primaryEmail || null,
        lines: await findLines(client, id)
      };
    },
    async update(id, data) {
      await client.mutation({ updateOffer: { __args: { id, data }, id: true } });
    }
  };
}

/** Lines with the same order keep the order they were added in, so a total never moves by chance. */
async function findLines(client: CoreApiClient, offerId: string): Promise<OfferLine[]> {
  const nodes = await readAll(async (after) => {
    const { offerLines } = await client.query({
      offerLines: {
        __args: {
          filter: { offerId: { eq: offerId } },
          orderBy: [
            { sortOrder: 'AscNullsLast' },
            { createdAt: 'AscNullsLast' },
            { id: 'AscNullsLast' }
          ],
          first: pageSize,
          after
        },
        edges: {
          node: {
            description: true,
            quantity: true,
            vatRate: true,
            unitPrice: { amountMicros: true, currencyCode: true }
          }
        },
        pageInfo: { hasNextPage: true, endCursor: true }
      }
    });

    return offerLines;
  });

  return nodes.map(({ description, quantity, vatRate, unitPrice }, position) => {
    const price = toMoney(unitPrice);

    if (!vatRate || !price)
      throw new DomainError(
        'OFFER_LINE_INCOMPLETE',
        `Indica prezzo e aliquota IVA della riga «${description ?? ''}».`
      );

    return {
      description: description ?? '',
      quantity: String(quantity ?? 0),
      unitPrice: price,
      vatRate: vatRate.replace('VAT_', '') as VatRate,
      position
    };
  });
}
