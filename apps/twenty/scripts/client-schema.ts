/**
 * Keeps the typed client in step with our objects. An installed `twenty-client-sdk` knows only
 * Twenty's standard ones, so a query for one of ours would typecheck only on the machine that last
 * ran `twenty app apply`.
 *
 * Without options it generates the client from the committed `schema.graphql`; `check:setup` and CI
 * do so after installing. `--save` commits the schema of the last `app apply` instead: run it
 * after `bun run test:integration` when an entity changed.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import { replaceCoreClient } from 'twenty-client-sdk/generate';

import { sortSchema } from './sorted-schema';

const packageRoot = fileURLToPath(new URL('../node_modules/twenty-client-sdk', import.meta.url));

const generatedSchema = `${packageRoot}/dist/core/generated/schema.graphql`;

const committedSchema = fileURLToPath(new URL('../schema.graphql', import.meta.url));

if (process.argv.includes('--save'))
  await writeFile(committedSchema, sortSchema(await readFile(generatedSchema, 'utf8')));
else await replaceCoreClient({ packageRoot, schema: await readFile(committedSchema, 'utf8') });
