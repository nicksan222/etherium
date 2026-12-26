import { FREEZE_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/freeze-offer';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const FreezeOffer = () => (
  <RecordCommand
    path="freeze-offer"
    success="Copia pronta: scaricala dalle copie inviate e spediscila dalla tua casella."
  />
);

export default defineFrontComponent({
  universalIdentifier: FREEZE_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'freeze-offer',
  isHeadless: true,
  component: FreezeOffer
});
