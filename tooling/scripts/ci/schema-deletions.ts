/**
 * Fails when a change deletes Twenty metadata nobody approved. Deploying it would drop objects
 * and fields with their data, and Twenty cannot undo that.
 *
 * Reads the output of `twenty app plan --prune --json` from stdin, planned against a server that
 * runs the version on `main`. The format is undocumented: `fixtures/` holds real output of Twenty
 * 2.75.0. Whatever does not look like it fails, so an unread plan never passes.
 *
 * `DESCRIPTION` holds the description of the pull request, where a line approves one deletion:
 * `Deletes fieldMetadata rentalItem.price: replaced by the price list.`
 */
export type Deletion = { type: string; name: string };

type Json = Readonly<Record<string, unknown>>;

type Action = {
  type: 'create' | 'update' | 'delete';
  metadataName: string;
  universalIdentifier: string;
  cascadedFrom: unknown;
  entity: Json;
};

/** Lists what the plan deletes. What goes with a listed deletion, like its views, is left out. */
export function findDeletions(plan: unknown): Deletion[] {
  const { actions, summary } = readPlan(plan);
  const deleted = actions.filter(({ type }) => type === 'delete');
  const deletedById = new Map(deleted.map((action) => [action.universalIdentifier, action]));
  const listed = deleted.filter((action) => !goesWith(action, deletedById));
  const counted = {
    delete: deleted.length,
    destructive: listed.filter(holdsData).length,
    cascaded: deleted.length - listed.length
  };

  for (const [key, count] of Object.entries(counted)) {
    if (summary[key] !== count)
      throw unreadable(`its summary counts ${summary[key]} "${key}", its actions ${count}`);
  }

  const entities = new Map(
    actions.map(({ universalIdentifier, entity }) => [universalIdentifier, entity])
  );

  return listed.map(({ metadataName, universalIdentifier }) => ({
    type: metadataName,
    name: qualifiedName(universalIdentifier, entities)
  }));
}

/** The deletions the description does not approve. Each line covers one, even of the same name. */
export function unapprovedDeletions(
  deletions: readonly Deletion[],
  description: string
): Deletion[] {
  const lines = description.replaceAll(/<!--[\s\S]*?(?:-->|$)/g, '').split('\n');

  return deletions.filter((deletion) => {
    const approval = approvalOf(deletion);
    const line = lines.findIndex((text) => {
      const [before, reason] = text.split(approval, 2);

      return /^\s*(?:[-*] )?$/.test(before ?? '') && isText(reason);
    });

    if (line !== -1) lines.splice(line, 1);

    return line === -1;
  });
}

function approvalOf({ type, name }: Deletion): string {
  return `Deletes ${type} ${name}:`;
}

function readPlan(plan: unknown): { actions: Action[]; summary: Json } {
  if (!isObject(plan) || plan.schemaVersion !== 1) throw unreadable('it has no "schemaVersion": 1');

  const { ok, error, data } = plan;

  if (ok === false)
    throw new Error(
      `Twenty could not plan the change. Fix this and plan again:\n${JSON.stringify(error, null, 2)}`
    );

  if (ok !== true) throw unreadable('it has no "ok"');

  if (!isObject(data) || data.plan !== true || !Array.isArray(data.actions))
    throw unreadable('it has no "plan": true with a list of "actions"');

  if (!isObject(data.summary)) throw unreadable('it has no "summary"');

  if (data.inferDeletionFromMissingEntities !== true)
    throw unreadable('it was made without --prune and leaves deletions out');

  return { actions: data.actions.map(readAction), summary: data.summary };
}

function readAction(action: unknown): Action {
  if (!isObject(action)) throw unreadable('an action is not an object');

  const { type, metadataName } = action;
  const entity = isObject(action.flatEntity) ? action.flatEntity : {};
  // A created entity has no identifier but its own.
  const universalIdentifier = action.universalIdentifier ?? entity.universalIdentifier;

  if (type !== 'create' && type !== 'update' && type !== 'delete')
    throw unreadable(`it has an action of unknown type ${JSON.stringify(type)}`);

  if (!isText(metadataName)) throw unreadable(`a ${type} action has no "metadataName"`);

  if (!isText(universalIdentifier))
    throw unreadable(`a ${type} action of ${metadataName} has no "universalIdentifier"`);

  return {
    type,
    metadataName,
    universalIdentifier,
    cascadedFrom: action.cascadedFromUniversalIdentifier,
    entity
  };
}

function unreadable(problem: string, cause?: unknown): Error {
  return new Error(
    `Cannot tell what the plan deletes: ${problem}. Pass the whole output of ` +
      '`twenty app plan --prune --json`; if Twenty changed its format, save the new output in ' +
      'tooling/scripts/ci/fixtures and update schema-deletions.ts.',
    { cause }
  );
}

/** Dropping one of these drops the table or the column behind it. */
function holdsData({ metadataName }: Action): boolean {
  return metadataName === 'objectMetadata' || metadataName === 'fieldMetadata';
}

/**
 * Whether approving another deletion approves this one too. As in the CLI's own summary, lost data
 * only goes with an object or a field, whose deletion already announces it.
 */
function goesWith(action: Action, deletedById: ReadonlyMap<unknown, Action>): boolean {
  const root = deletedById.get(action.cascadedFrom);

  return root !== undefined && root !== action && (!holdsData(action) || holdsData(root));
}

/**
 * `object.field.option`. A parent the plan does not mention appears as its identifier, which
 * still finds it in the source and keeps apart two fields with the same name.
 */
function qualifiedName(identifier: string, entities: ReadonlyMap<string, Json>): string {
  const entity = entities.get(identifier) ?? {};
  const { nameSingular, name, key, value, label, title } = entity;
  // The value of a select option comes before its label, which two options can share.
  const own = [nameSingular, name, key, value, label, title].find(isText) ?? identifier;
  const parent = [
    entity.fieldMetadataUniversalIdentifier,
    entity.objectMetadataUniversalIdentifier
  ].find(isText);

  return parent ? `${qualifiedName(parent, entities)}.${own}` : own;
}

function isObject(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

if (import.meta.main) {
  const plan: unknown = await Bun.stdin.json().catch((cause: unknown) => {
    throw unreadable('it is not JSON', cause);
  });
  const deletions = findDeletions(plan);
  const unapproved = unapprovedDeletions(deletions, process.env.DESCRIPTION ?? '');

  for (const deletion of unapproved)
    console.error(
      'Unapproved deletion. Restore it in apps/twenty/src or, if it can go for good, add this ' +
        'line to the pull request description, with your reason after the colon, and run the job ' +
        `again:\n${approvalOf(deletion)}`
    );

  if (unapproved.length > 0) process.exitCode = 1;
  else console.log(`Schema deletions: ${deletions.length}, all approved.`);
}
