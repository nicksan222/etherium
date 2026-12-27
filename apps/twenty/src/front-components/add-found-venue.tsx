import { ADD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/found-venue';
import { defineFrontComponent } from 'twenty-sdk/define';
import { Command, CommandModal, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { equals, readRecords } from './shared/records';
import { runRoute } from './shared/run-route';
import { useLoaded } from './shared/use-loaded';

type FoundVenue = { state: string; venue: { name: string | null } | null };

/** What to ask before adding: `null` when nothing of ours looks like this venue. */
async function loadDoubt(id: string): Promise<string | null> {
  const [found] = await readRecords<FoundVenue>('foundVenues', {
    filter: equals('id', id),
    withRelations: true
  });

  return found?.state === 'MAYBE_KNOWN' ? describeDoubt(found) : null;
}

const describeDoubt = ({ venue }: FoundVenue) =>
  `Forse c’è già: «${venue?.name ?? 'una sede nel cestino'}». Aggiungila solo se è un’altra.`;

/** Asks first when the venue may be one of ours. The server refuses a doubtful one either way. */
const AddFoundVenue = () => {
  const [recordId] = useSelectedRecordIds();
  const [doubt] = useLoaded(recordId, loadDoubt);

  const add = async (isConfirmed: boolean) => {
    await runRoute(
      'add-found-venue',
      { recordId, isConfirmed },
      { message: 'Sede aggiunta, da contattare.' }
    );
  };

  if (doubt.status === 'LOADING') return null;

  if (doubt.status === 'FAILED' || !doubt.value) return <Command execute={() => add(false)} />;

  return (
    <CommandModal
      title="Aggiungere un’altra sede?"
      subtitle={doubt.value}
      confirmButtonText="È un’altra, aggiungi"
      confirmButtonAccent="blue"
      execute={() => add(true)}
    />
  );
};

export default defineFrontComponent({
  universalIdentifier: ADD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'add-found-venue',
  isHeadless: true,
  component: AddFoundVenue
});
