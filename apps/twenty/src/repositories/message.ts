import { CoreApiClient } from 'twenty-client-sdk/core';

import { sharedText } from '../domain/conversation';
import type { Person } from './person';

type Message = {
  /** Empty when the mailbox does not share it with this person. */
  subject: string;
  sender: { email: string; name: string; person: Person | null } | null;
};

export type MessageRepository = { find(id: string): Promise<Message | undefined> };

/** Reads as the person who called, so nobody turns an email they cannot see into a request. */
export function messageRepository(client = new CoreApiClient()): MessageRepository {
  return {
    async find(id) {
      const { messages } = await client.query({
        messages: {
          __args: { filter: { id: { eq: id } }, first: 1 },
          edges: {
            node: {
              subject: true,
              messageParticipants: {
                __args: { filter: { role: { eq: 'FROM' } }, first: 1 },
                edges: {
                  node: { handle: true, displayName: true, person: { id: true, companyId: true } }
                }
              }
            }
          }
        }
      });
      const node = messages?.edges[0]?.node;

      if (!node) return undefined;

      const sender = node.messageParticipants?.edges[0]?.node;

      return {
        subject: sharedText(node.subject ?? '') ?? '',
        sender: sender?.handle ? toSender({ ...sender, handle: sender.handle }) : null
      };
    }
  };
}

type Participant = {
  handle: string;
  displayName?: string | null;
  person?: { id: string; companyId?: string | null } | null;
};

const toSender = ({ handle, displayName, person }: Participant): Message['sender'] => ({
  email: handle,
  name: displayName ?? '',
  person: person ? { id: person.id, companyId: person.companyId ?? null } : null
});
