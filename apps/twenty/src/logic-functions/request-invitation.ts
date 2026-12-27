import { requestInvitation } from 'src/commands/request-invitation';
import { publicRoute, readText } from 'src/commands/route';
import { invitationRepository } from 'src/repositories/invitation';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '9f4c86de-6829-4063-9b54-c511a6a4a685',
  name: 'request-invitation',
  description: 'Salva chi chiede un invito dal sito pubblico.',
  timeoutSeconds: 30,
  // oxlint-disable-next-line events/authenticated-routes -- anyone may ask from the public site, and the answer says nothing about who is saved
  httpRouteTriggerSettings: {
    path: '/request-invitation',
    httpMethod: 'POST',
    isAuthRequired: false
  },
  handler: ({ body }: { body: unknown }) =>
    publicRoute(async () => {
      await requestInvitation(
        { email: readText(body, 'email'), trap: readText(body, 'website'), now: new Date() },
        invitationRepository()
      );

      return { received: true };
    })
});
