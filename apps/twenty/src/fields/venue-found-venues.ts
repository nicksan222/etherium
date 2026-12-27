import {
  FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import {
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'foundVenues',
  label: 'Trovata nelle ricerche',
  icon: 'IconMapSearch',
  relationTargetObjectMetadataUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
