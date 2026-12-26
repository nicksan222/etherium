import {
  SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/space-capacity';
import { SPACE_LAYOUT_OPTIONS } from 'src/constants/space-layout';
import {
  VENUE_SPACE_CAPACITIES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  nameSingular: 'spaceCapacity',
  namePlural: 'spaceCapacities',
  labelSingular: 'Capienza',
  labelPlural: 'Capienze',
  description: 'Quante persone contiene uno spazio con un allestimento. Senza fonte non fa fede.',
  icon: 'IconUsersGroup',
  labelIdentifierFieldMetadataUniversalIdentifier: SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'space',
      label: 'Spazio',
      icon: 'IconDoor',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        VENUE_SPACE_CAPACITIES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'spaceId'
      }
    },
    {
      universalIdentifier: SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'layout',
      label: 'Allestimento',
      icon: 'IconArmchair',
      options: SPACE_LAYOUT_OPTIONS
    },
    {
      universalIdentifier: SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'maxPeople',
      label: 'Persone al massimo',
      icon: 'IconUsers'
    },
    {
      universalIdentifier: SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'sourceUrl',
      label: 'Fonte',
      icon: 'IconLink'
    },
    {
      universalIdentifier: SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'verifiedAt',
      label: 'Verificata il',
      icon: 'IconCalendarCheck'
    }
  ]
});
