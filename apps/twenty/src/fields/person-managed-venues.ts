import { PERSON_MANAGED_VENUES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import {
  VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  universalIdentifier: PERSON_MANAGED_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'managedVenues',
  label: 'Sedi gestite',
  icon: 'IconBuildingCastle',
  relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
