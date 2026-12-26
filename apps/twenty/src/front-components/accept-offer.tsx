import { useState } from 'react';
import { ACCEPT_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/accept-offer';
import { defineFrontComponent } from 'twenty-sdk/define';
import { closeSidePanel, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { Form, LongTextField, TextField } from './shared/form';
import { runRoute } from './shared/run-route';

const AcceptOffer = () => {
  const [recordId] = useSelectedRecordIds();
  const [acceptedByName, setAcceptedByName] = useState('');
  const [evidence, setEvidence] = useState('');

  const accept = async () => {
    await runRoute(
      'accept-offer',
      { recordId, acceptedByName, evidence },
      { message: 'Accettazione registrata.', next: closeSidePanel }
    );
  };

  return (
    <Form
      action="Registra l’accettazione"
      isReady={acceptedByName.trim() !== '' && evidence.trim() !== ''}
      onSubmit={accept}
    >
      <TextField label="Chi ha accettato" value={acceptedByName} onChange={setAcceptedByName} />
      <LongTextField
        label="Prova, per esempio «email del 3 maggio»"
        value={evidence}
        onChange={setEvidence}
      />
    </Form>
  );
};

export default defineFrontComponent({
  universalIdentifier: ACCEPT_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'accept-offer',
  component: AcceptOffer
});
