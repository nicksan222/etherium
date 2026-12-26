import { useState } from 'react';
import { CREATE_EVENT_FROM_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/create-event-from-offer';
import { defineFrontComponent } from 'twenty-sdk/define';
import { AppPath, navigate, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { Form, SelectField } from './shared/form';
import { runRoute } from './shared/run-route';
import { useOptions } from './shared/use-options';

/** Either a new event from a template, or the revenues of this offer on an event that exists. */
const CreateEventFromOffer = () => {
  const [recordId] = useSelectedRecordIds();
  const templates = useOptions('eventTemplates');
  const events = useOptions('eventProjects');
  const [templateId, setTemplateId] = useState('');
  const [eventProjectId, setEventProjectId] = useState('');

  const chooseTemplate = (id: string) => {
    setTemplateId(id);
    setEventProjectId('');
  };

  const chooseEvent = (id: string) => {
    setEventProjectId(id);
    setTemplateId('');
  };

  const create = async () => {
    const target = eventProjectId ? { eventProjectId } : { templateId };

    await runRoute<{ eventProjectId: string }>(
      'create-event-from-offer',
      { recordId, ...target },
      { message: 'Evento pronto.', next: ({ eventProjectId: id }) => openEvent(id) }
    );
  };

  return (
    <Form
      action={eventProjectId ? 'Collega all’evento' : 'Crea l’evento'}
      isReady={(templateId || eventProjectId) !== ''}
      onSubmit={create}
    >
      <SelectField
        label="Nuovo evento dal modello"
        value={templateId}
        onChange={chooseTemplate}
        options={templates}
      />
      <SelectField
        label="Oppure un evento che esiste già"
        value={eventProjectId}
        onChange={chooseEvent}
        options={events}
      />
    </Form>
  );
};

const openEvent = (objectRecordId: string) =>
  navigate(AppPath.RecordShowPage, { objectNameSingular: 'eventProject', objectRecordId });

export default defineFrontComponent({
  universalIdentifier: CREATE_EVENT_FROM_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'create-event-from-offer',
  component: CreateEventFromOffer
});
