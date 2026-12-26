import { useEffect, useState } from 'react';
import { enqueueSnackbar } from 'twenty-sdk/front-component';

import type { Option } from './form';
import { readRecords } from './records';

/** Every record of an object by name, for a list to choose from. */
export function useOptions(objects: string): Option[] {
  const [options, setOptions] = useState<Option[]>([]);

  useEffect(() => {
    readRecords<Option>(objects).then(
      (records) => setOptions(records.toSorted((a, b) => a.name.localeCompare(b.name, 'it'))),
      () => enqueueSnackbar({ message: 'Non riesco a leggere l’elenco.', variant: 'error' })
    );
  }, [objects]);

  return options;
}
