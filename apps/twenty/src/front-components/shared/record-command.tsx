import { Command, useSelectedRecordIds } from 'twenty-sdk/front-component';

import { runRoute } from './run-route';

/** A button that calls one of our routes for the selected record and says how it went. */
export function RecordCommand({ path, success }: { path: string; success: string }) {
  const [recordId] = useSelectedRecordIds();

  return (
    <Command
      execute={async () => {
        await runRoute(path, { recordId }, { message: success });
      }}
    />
  );
}
