import {
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_VENUES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineField, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'zone',
  label: 'Zona',
  icon: 'IconMapPin',
  relationTargetObjectMetadataUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: ZONE_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'zoneId'
  }
});
