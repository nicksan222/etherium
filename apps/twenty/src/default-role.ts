import {
  APP_DISPLAY_NAME,
  DEFAULT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/universal-identifiers';
import { defineApplicationRole, STANDARD_OBJECT, SystemPermissionFlag } from 'twenty-sdk/define';

export default defineApplicationRole({
  universalIdentifier: DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  label: `${APP_DISPLAY_NAME} default function role`,
  description: `${APP_DISPLAY_NAME} default function role`,
  recordsPermissions: {
    canReadAllRecords: true,
    canUpdateAllRecords: true,
    canSoftDeleteAllRecords: true,
    canDestroyAllRecords: false,
    // Only `erase-person` destroys anything.
    objects: [
      {
        objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
        canDestroyAllRecords: true
      }
    ]
  },
  // `freeze-offer` stores the document the client receives.
  permissionFlagUniversalIdentifiers: [SystemPermissionFlag.UPLOAD_FILE],
  canBeAssignedToUsers: false,
  canBeAssignedToApiKeys: false
});
