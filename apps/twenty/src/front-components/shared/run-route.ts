import { RestApiClient, RestApiClientError } from 'twenty-client-sdk/rest';
import { enqueueSnackbar } from 'twenty-sdk/front-component';

const unexpected = 'Qualcosa non ha funzionato. Riprova.';

type Success<T> = {
  message: string;
  /** What the screen does next, such as closing the form. */
  next?: (answer: T) => Promise<void>;
};

/** Calls one of our routes and tells the person how it went. Gives `undefined` when it failed. */
export async function runRoute<T>(
  path: string,
  body: Record<string, unknown>,
  success?: Success<T>
): Promise<T | undefined> {
  try {
    const answer = await new RestApiClient().post<T>(`/s/${path}`, body);

    if (success) await enqueueSnackbar({ message: success.message, variant: 'success' });

    await success?.next?.(answer);

    return answer;
  } catch (error) {
    await enqueueSnackbar({ message: refusalMessage(error), variant: 'error' });

    return undefined;
  }
}

/** Our routes answer a refusal with its message. Anything else may be technical, or private. */
function refusalMessage(error: unknown): string {
  return error instanceof RestApiClientError && isRefusal(error.body)
    ? error.body.message
    : unexpected;
}

function isRefusal(body: unknown): body is { code: string; message: string } {
  const { code, message } = Object(body) as Record<string, unknown>;

  return typeof code === 'string' && typeof message === 'string';
}
