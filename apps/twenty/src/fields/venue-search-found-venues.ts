import {
  FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_SEARCH_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'foundVenues',
  label: 'Sedi trovate',
  icon: 'IconMapSearch',
  relationTargetObjectMetadataUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
