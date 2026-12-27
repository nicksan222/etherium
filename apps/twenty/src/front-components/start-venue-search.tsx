import { useEffect, useState } from 'react';
import { START_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { defineFrontComponent } from 'twenty-sdk/define';
import {
  AppPath,
  closeSidePanel,
  navigate,
  useSelectedRecordIds
} from 'twenty-sdk/front-component';

import { Form, LongTextField, TextField } from './shared/form';
import { readRecord } from './shared/records';
import { runRoute } from './shared/run-route';

const openSearch = async ({ searchId }: { searchId: string }) => {
  await closeSidePanel();
  await navigate(AppPath.RecordShowPage, {
    objectNameSingular: 'venueSearch',
    objectRecordId: searchId
  });
};

const StartVenueSearch = () => {
  const [recordId] = useSelectedRecordIds();
  const [request, setRequest] = useState('');
  const [people, setPeople] = useState('');

  useEffect(() => {
    if (!recordId) return;

    // Only a suggestion: without it, or if the person was faster, the form works the same.
    readRecord<{ notes: string | null }>('zones', recordId).then(
      (zone) => setRequest((written) => written || (zone?.notes ?? '')),
      () => undefined
    );
  }, [recordId]);

  const start = async () => {
    await runRoute<{ searchId: string }>(
      'start-venue-search',
      { recordId, request, people },
      { message: 'Ricerca avviata: può richiedere qualche minuto.', next: openSearch }
    );
  };

  return (
    <Form action="Cerca sul web" isReady={request.trim() !== ''} onSubmit={start}>
      <LongTextField label="Che cosa cerchi" value={request} onChange={setRequest} />
      <TextField label="Persone (facoltativo)" value={people} onChange={setPeople} />
      <span>Le sedi nuove che il loro sito conferma si aggiungono da sole alle nostre.</span>
      <span>Il testo va a un servizio AI esterno: non scrivere nomi di clienti.</span>
    </Form>
  );
};

export default defineFrontComponent({
  universalIdentifier: START_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'start-venue-search',
  component: StartVenueSearch
});
