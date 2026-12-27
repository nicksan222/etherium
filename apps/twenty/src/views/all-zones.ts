import {
  ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '3a278cd7-ee4b-4637-a6aa-cbd2b6114424',
  name: 'Zone',
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconMapPin',
  position: 0,
  fields: [
    {
      universalIdentifier: '60d06b1c-0d43-4a0e-823b-cec4f4834c1c',
      fieldMetadataUniversalIdentifier: ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '290604bf-4b32-48af-9f45-6af1444b476f',
      fieldMetadataUniversalIdentifier: ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
