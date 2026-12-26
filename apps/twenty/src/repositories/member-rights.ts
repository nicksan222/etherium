import { MetadataApiClient } from 'twenty-client-sdk/metadata';

import { approveOffersFlag } from '../domain/approval';

export type MemberRights = { canApproveOffers(): Promise<boolean> };

/**
 * Reads the roles of the person who called the function, so it must not run as the application.
 * Nobody has the right until an administrator adds it to a role.
 */
export function memberRights(client = new MetadataApiClient()): MemberRights {
  return {
    async canApproveOffers() {
      const { currentUser } = await client.query({
        currentUser: { workspaceMember: { roles: { permissionFlags: { flag: true } } } }
      });
      const roles = currentUser.workspaceMember?.roles ?? [];

      return roles.some((role) =>
        role.permissionFlags?.some(({ flag }) => flag === approveOffersFlag)
      );
    }
  };
}
