import {
  OFFER_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import {
  OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-line';
import {
  defineObject,
  FieldType,
  NumberDataType,
  OnDeleteAction,
  RelationType
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'offerLine',
  namePlural: 'offerLines',
  labelSingular: 'Riga dell’offerta',
  labelPlural: 'Righe delle offerte',
  description: 'Un prezzo dell’offerta. Uno sconto è una riga con prezzo negativo.',
  icon: 'IconList',
  labelIdentifierFieldMetadataUniversalIdentifier:
    OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'description',
      label: 'Descrizione',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'offer',
      label: 'Offerta',
      icon: 'IconFileInvoice',
      relationTargetObjectMetadataUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: OFFER_LINES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'offerId'
      }
    },
    {
      universalIdentifier: OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'sortOrder',
      label: 'Ordine',
      icon: 'IconSortAscending'
    },
    {
      universalIdentifier: OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'quantity',
      label: 'Quantità',
      icon: 'IconHash',
      universalSettings: { dataType: NumberDataType.FLOAT, decimals: 3 }
    },
    {
      universalIdentifier: OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.CURRENCY,
      name: 'unitPrice',
      label: 'Prezzo unitario',
      icon: 'IconCurrencyEuro',
      universalSettings: { format: 'full', decimals: 2 },
      defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
    },
    {
      universalIdentifier: OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'vatRate',
      label: 'Aliquota IVA',
      icon: 'IconPercentage',
      options: [
        { value: 'VAT_0', label: '0%', color: 'gray', position: 0 },
        { value: 'VAT_4', label: '4%', color: 'blue', position: 1 },
        { value: 'VAT_5', label: '5%', color: 'green', position: 2 },
        { value: 'VAT_10', label: '10%', color: 'orange', position: 3 },
        { value: 'VAT_22', label: '22%', color: 'red', position: 4 }
      ]
    }
  ]
});
