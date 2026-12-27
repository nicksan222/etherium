import { RETRY_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const RetryVenueSearch = () => (
  <RecordCommand path="retry-venue-search" success="Ricerca ripartita." />
);

export default defineFrontComponent({
  universalIdentifier: RETRY_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'retry-venue-search',
  isHeadless: true,
  component: RetryVenueSearch
});
