import { useCallback, useEffect, useState } from 'react';
import { DomainError } from 'src/domain/domain-error';

export type Loaded<T> =
  | { status: 'LOADING' }
  | { status: 'FAILED'; message: string }
  | { status: 'READY'; value: T };

/** Loads something for the record on screen, again when asked, and forgets an answer that is late. */
export function useLoaded<T>(
  recordId: string | undefined,
  load: (recordId: string) => Promise<T>
): [Loaded<T>, () => void] {
  const [loaded, setLoaded] = useState<Loaded<T>>({ status: 'LOADING' });
  const [attempt, setAttempt] = useState(0);
  const reload = useCallback(() => setAttempt((count) => count + 1), []);

  useEffect(() => {
    if (!recordId) return undefined;

    let isCurrent = true;
    const show = (next: Loaded<T>) => {
      if (isCurrent) setLoaded(next);
    };

    show({ status: 'LOADING' });
    load(recordId).then(
      (value) => show({ status: 'READY', value }),
      (error) => show({ status: 'FAILED', message: failureMessage(error) })
    );

    return () => {
      isCurrent = false;
    };
  }, [recordId, load, attempt]);

  return [loaded, reload];
}

/** Our own refusals say what to correct, such as an amount in another currency. */
const failureMessage = (error: unknown) =>
  error instanceof DomainError ? error.message : 'Non riesco a leggere questi dati.';
