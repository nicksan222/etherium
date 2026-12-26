import {
  VENUE_SPACES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'venueSpace',
  namePlural: 'venueSpaces',
  labelSingular: 'Spazio',
  labelPlural: 'Spazi',
  description: 'Una sala o un’area di una sede.',
  icon: 'IconDoor',
  labelIdentifierFieldMetadataUniversalIdentifier: VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venue',
      label: 'Sede',
      icon: 'IconBuildingCastle',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: VENUE_SPACES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'venueId'
      }
    }
  ]
});
