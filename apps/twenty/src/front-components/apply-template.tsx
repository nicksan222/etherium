import { useState } from 'react';
import { APPLY_TEMPLATE_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/apply-template';
import { defineFrontComponent } from 'twenty-sdk/define';
import { closeSidePanel, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { Form, SelectField } from './shared/form';
import { runRoute } from './shared/run-route';
import { useOptions } from './shared/use-options';

const ApplyTemplate = () => {
  const [recordId] = useSelectedRecordIds();
  const templates = useOptions('eventTemplates');
  const [templateId, setTemplateId] = useState('');

  const apply = async () => {
    await runRoute(
      'apply-template',
      { recordId, templateId },
      { message: 'Attività e budget creati.', next: closeSidePanel }
    );
  };

  return (
    <Form action="Applica il modello" isReady={templateId !== ''} onSubmit={apply}>
      <SelectField
        label="Modello"
        value={templateId}
        onChange={setTemplateId}
        options={templates}
      />
      <span>Se l’evento ha già alcune di queste voci, aggiungo solo quelle che mancano.</span>
    </Form>
  );
};

export default defineFrontComponent({
  universalIdentifier: APPLY_TEMPLATE_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'apply-template',
  component: ApplyTemplate
});
