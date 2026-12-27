import {
  ZONE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_PROVINCE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_PROVINCE_CODE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_REGION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: ZONE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Zona: campi',
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '23fc33d8-872a-4c04-9e1b-1982f8f328ee',
      fieldMetadataUniversalIdentifier: ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'c8009c99-b09b-4c14-bae0-4299a5d42135',
      fieldMetadataUniversalIdentifier: ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '19f47bfc-fdc1-49f9-ad61-ca89db3719aa',
      fieldMetadataUniversalIdentifier: ZONE_PROVINCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '23ab153b-10c0-42d9-8bd7-c340d87d5b87',
      fieldMetadataUniversalIdentifier: ZONE_PROVINCE_CODE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '373003ba-5386-42b6-bc5c-3e8c445bf3d2',
      fieldMetadataUniversalIdentifier: ZONE_REGION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
