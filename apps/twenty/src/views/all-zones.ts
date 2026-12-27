import {
  ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_PROVINCE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_PROVINCE_CODE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_REGION_FIELD_UNIVERSAL_IDENTIFIER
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
    },
    {
      universalIdentifier: 'aa4ce05d-7da1-4ad0-a5f2-52329917b2ee',
      fieldMetadataUniversalIdentifier: ZONE_PROVINCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6650b41d-473a-4894-a691-b7e05c2aceb6',
      fieldMetadataUniversalIdentifier: ZONE_PROVINCE_CODE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '1c9a1731-23cb-4bc9-b5ae-7561cd39c634',
      fieldMetadataUniversalIdentifier: ZONE_REGION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ],
  sorts: [
    {
      universalIdentifier: 'd4cb1202-76b5-4eb0-8f3e-86f1497f6eab',
      fieldMetadataUniversalIdentifier: ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
