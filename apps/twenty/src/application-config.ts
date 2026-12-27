import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER
} from 'src/constants/universal-identifiers';
import { defineApplication } from 'twenty-sdk/define';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  applicationVariables: {
    TYPESAFE_API_KEY: {
      universalIdentifier: 'd90c5734-c6d2-4c18-a82c-872143e92fdb',
      label: 'Chiave API di TypeSafe',
      description:
        'Valuta le sedi trovate sul web. Senza chiave restano tutte da verificare a mano.',
      isSecret: true
    }
  }
});
