import { useState } from 'react';
import { RESCHEDULE_EVENT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/reschedule-event';
import { formatDate } from 'src/domain/format';
import type { DueDateProposal } from 'src/domain/template';
import { defineFrontComponent } from 'twenty-sdk/define';
import { closeSidePanel, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { Form, TextField } from './shared/form';
import { runRoute } from './shared/run-route';
import { listStyle, rowStyle } from './shared/theme';

const path = 'reschedule-tasks';

/** First shows what would change, then changes only that and only when asked. */
const RescheduleEvent = () => {
  const [recordId] = useSelectedRecordIds();
  const [newDate, setNewDate] = useState('');
  const [proposals, setProposals] = useState<DueDateProposal[]>();

  const changeDate = (date: string) => {
    setNewDate(date);
    setProposals(undefined);
  };

  const propose = async () => {
    const answer = await runRoute<{ proposals: DueDateProposal[] }>(path, { recordId, newDate });

    setProposals(answer?.proposals);
  };

  const confirm = async () => {
    const confirmedTaskIds = proposals?.flatMap(({ taskId, proposedDate }) =>
      proposedDate ? taskId : []
    );

    await runRoute(
      path,
      { recordId, newDate, confirmedTaskIds },
      { message: 'Evento spostato.', next: closeSidePanel }
    );
  };

  return (
    <Form
      action={proposals ? 'Conferma e sposta' : 'Mostra che cosa cambia'}
      isReady={newDate !== ''}
      onSubmit={proposals ? confirm : propose}
    >
      <TextField type="date" label="Nuova data" value={newDate} onChange={changeDate} />
      {proposals && <Proposals proposals={proposals} />}
      <span>Le sessioni restano al loro orario: spostale dalla scheda «Sessioni».</span>
    </Form>
  );
};

function Proposals({ proposals }: { proposals: DueDateProposal[] }) {
  if (proposals.length === 0) return <span>Nessuna attività da spostare.</span>;

  return (
    <ul style={listStyle}>
      {proposals.map(({ taskId, title, currentDate, proposedDate }) => (
        <li key={taskId} style={rowStyle}>
          <span>{title}</span>
          <span>
            {proposedDate
              ? `${showDate(currentDate)} → ${showDate(proposedDate)}`
              : 'Fuori dal piano: resta com’è'}
          </span>
        </li>
      ))}
    </ul>
  );
}

const showDate = (date: string | null) => (date ? formatDate(date) : 'senza data');

export default defineFrontComponent({
  universalIdentifier: RESCHEDULE_EVENT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'reschedule-event',
  component: RescheduleEvent
});
