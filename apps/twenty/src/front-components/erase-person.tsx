import { ERASE_PERSON_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/erase-person';
import { defineFrontComponent } from 'twenty-sdk/define';
import { CommandModal, enqueueSnackbar, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { runRoute } from './shared/run-route';

const ErasePerson = () => {
  const [recordId] = useSelectedRecordIds();

  const erase = async () => {
    const answer = await runRoute<{ remaining: string[] }>('erase-person', { recordId });

    if (answer)
      await enqueueSnackbar({
        message: 'Persona cancellata. Restano da eliminare a mano:',
        detailedMessage: answer.remaining.join(' '),
        variant: 'warning',
        duration: 60_000
      });
  };

  return (
    <CommandModal
      title="Cancellare la persona per sempre?"
      subtitle="Non si può annullare e non resta nel cestino. Le trattative restano, senza la persona."
      confirmButtonText="Cancella per sempre"
      confirmButtonAccent="danger"
      execute={erase}
    />
  );
};

export default defineFrontComponent({
  universalIdentifier: ERASE_PERSON_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'erase-person',
  isHeadless: true,
  component: ErasePerson
});
