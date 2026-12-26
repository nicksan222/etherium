import { CoreApiClient } from 'twenty-client-sdk/core';
import { MetadataApiClient } from 'twenty-client-sdk/metadata';

import type { SentOffer } from '../domain/acceptance';
import type { OfferSnapshot } from '../domain/offer-document';
import { createOnce } from './create-once';

type NewSentOffer = {
  snapshot: OfferSnapshot;
  fingerprint: string;
  recipient: string;
  sentAt: string;
  sentByMemberId: string;
  document: { fileId: string; label: string };
};

type Acceptance = {
  acceptedAt: string;
  acceptedByName: string;
  acceptanceEvidence: string;
  recordedByMemberId: string;
};

export type SentOfferRepository = {
  uploadDocument(html: string, label: string): Promise<NewSentOffer['document']>;
  create(sentOffer: NewSentOffer): Promise<{ id: string; created: boolean }>;
  find(id: string): Promise<{ sentOffer: SentOffer; opportunityId: string | null } | undefined>;
  findCopy(
    offerId: string,
    version: number
  ): Promise<{ id: string; fingerprint: string } | undefined>;
  accept(id: string, acceptance: Acceptance): Promise<void>;
};

/** Only the app may write here: the object refuses people and API keys, administrators included. */
export function sentOfferRepository(
  documentFieldId: string,
  client = new CoreApiClient({ runAs: 'application' }),
  files: Pick<MetadataApiClient, 'uploadFile'> = new MetadataApiClient({ runAs: 'application' })
): SentOfferRepository {
  const findCopy = async (offerId: string, version: number) => {
    const { sentOffers } = await client.query({
      sentOffers: {
        __args: { filter: { offerId: { eq: offerId }, version: { eq: version } }, first: 1 },
        edges: { node: { id: true, fingerprint: true } }
      }
    });
    const node = sentOffers?.edges[0]?.node;

    return node && { id: node.id, fingerprint: node.fingerprint ?? '' };
  };

  return {
    findCopy,
    async uploadDocument(html, label) {
      const { id } = await files.uploadFile({
        fileBuffer: Buffer.from(html),
        filename: label,
        // oxlint-disable-next-line events/stable-identifiers -- the route passes the constant, which a repository may not import
        fieldMetadataUniversalIdentifier: documentFieldId
      });

      return { fileId: id, label };
    },
    create({ snapshot, document, ...sentOffer }) {
      const { offerId, name, version, validUntil } = snapshot;

      return createOnce(
        async () => {
          const { createSentOffer } = await client.mutation({
            createSentOffer: {
              __args: {
                data: {
                  ...sentOffer,
                  offerId,
                  version,
                  validUntil,
                  snapshot,
                  name: `${name} · versione ${version}`,
                  document: [document]
                }
              },
              id: true
            }
          });

          return createSentOffer!.id;
        },
        async () => (await findCopy(offerId, version))?.id
      );
    },
    async find(id) {
      const { sentOffers } = await client.query({
        sentOffers: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              fingerprint: true,
              version: true,
              validUntil: true,
              recipient: true,
              snapshot: true,
              acceptedAt: true,
              offer: { version: true, opportunityId: true }
            }
          }
        }
      });
      const node = sentOffers?.edges[0]?.node;

      if (!node) return undefined;

      return { sentOffer: toSentOffer(node), opportunityId: node.offer?.opportunityId ?? null };
    },
    async accept(id, data) {
      await client.mutation({ updateSentOffer: { __args: { id, data }, id: true } });
    }
  };
}

type Node = { [Field in keyof Omit<SentOffer, 'latestVersion'>]?: unknown } & {
  offer?: { version?: number | null } | null;
};

/** Without its fingerprint nothing can be accepted, so an empty value is refused later on. */
function toSentOffer({ offer, ...node }: Node): SentOffer {
  const missing = { fingerprint: '', version: 0, validUntil: '', recipient: '', acceptedAt: null };
  const present = Object.entries(node).filter(([, value]) => value !== null && value !== undefined);
  const copy = { ...missing, ...Object.fromEntries(present) } as Omit<SentOffer, 'latestVersion'>;

  return { ...copy, latestVersion: offer?.version ?? copy.version };
}
