import type { RunAgentResult } from 'twenty-sdk/logic-function';

import { DomainError } from '../domain/domain-error';
import type { SearchBrief } from '../domain/venue-search';

/** Looks for venues on the web and gives back the answer as the model wrote it. */
export type WebSearch = { findVenues(brief: SearchBrief): Promise<string> };

type RunAgent = (input: string) => Promise<Pick<RunAgentResult, 'status' | 'result' | 'error'>>;

/** Takes the agent to run, since only the functions of the app know which one it is. */
export function webSearch(run: RunAgent): WebSearch {
  return {
    async findVenues({ zone, request, people }) {
      const { status, result, error } = await run(JSON.stringify({ zone, request, people }));

      if (status !== 'COMPLETED')
        throw new DomainError(
          'WEB_SEARCH_FAILED',
          'La ricerca sul web non è riuscita. Controlla che il modello AI sia attivo e riprova.',
          { cause: error }
        );

      const { venues } = Object(result) as { venues?: unknown };

      return typeof venues === 'string' ? venues : '';
    }
  };
}
