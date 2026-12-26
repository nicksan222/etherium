import { CREATE_OFFER_VERSION_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/create-offer-version';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const CreateOfferVersion = () => (
  <RecordCommand path="create-offer-version" success="Nuova versione pronta da modificare." />
);

export default defineFrontComponent({
  universalIdentifier: CREATE_OFFER_VERSION_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'create-offer-version',
  isHeadless: true,
  component: CreateOfferVersion
});
