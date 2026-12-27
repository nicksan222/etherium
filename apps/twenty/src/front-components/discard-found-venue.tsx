import { DISCARD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/found-venue';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const DiscardFoundVenue = () => (
  <RecordCommand path="discard-found-venue" success="Sede scartata." />
);

export default defineFrontComponent({
  universalIdentifier: DISCARD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'discard-found-venue',
  isHeadless: true,
  component: DiscardFoundVenue
});
