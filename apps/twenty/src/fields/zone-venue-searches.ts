import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import {
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_VENUE_SEARCHES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: ZONE_VENUE_SEARCHES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'venueSearches',
  label: 'Ricerche sedi',
  icon: 'IconWorldSearch',
  relationTargetObjectMetadataUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
