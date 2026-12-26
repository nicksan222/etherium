import {
  OFFER_MARGINS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import {
  OFFER_MARGIN_ESTIMATED_COST_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-margin';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  nameSingular: 'offerMargin',
  namePlural: 'offerMargins',
  labelSingular: 'Margine dell’offerta',
  labelPlural: 'Margini delle offerte',
  description: 'Il costo stimato, visibile solo a chi può vedere i margini.',
  icon: 'IconChartPie',
  labelIdentifierFieldMetadataUniversalIdentifier: OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'offer',
      label: 'Offerta',
      icon: 'IconFileInvoice',
      relationTargetObjectMetadataUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: OFFER_MARGINS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'offerId'
      }
    },
    {
      universalIdentifier: OFFER_MARGIN_ESTIMATED_COST_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.CURRENCY,
      name: 'estimatedCost',
      label: 'Costo stimato',
      icon: 'IconCurrencyEuro',
      universalSettings: { format: 'full', decimals: 2 },
      defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
    }
  ]
});
