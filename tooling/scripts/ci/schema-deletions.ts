/**
 * Fails when a change deletes Twenty metadata nobody approved. Deploying it would drop objects
 * and fields with their data, and Twenty cannot undo that.
 *
 * Reads the output of `twenty app plan --prune --json`, planned against a server that runs the
 * version on `main`, and the approvals in `apps/twenty/approved-deletions.json`, each one
 * `{ "type", "name", "reason" }`. The format of the plan is undocumented: `fixtures/` holds real
 * output of Twenty 2.75.0. Whatever does not look like it fails, so an unread plan never passes.
 *
 * An approval is used up once its change is deployed. It then matches nothing, but failing on that
 * alone would break `main` right after the merge, and every change that deletes nothing. So the
 * next change that does delete something must remove it.
 *
 * Usage: `bun tooling/scripts/ci/schema-deletions.ts <plan.json>`, or `-` to read stdin.
 */
export type Deletion = { type: string; name: string };

export type Approval = Deletion & { reason: string };

const approvalsFile = 'apps/twenty/approved-deletions.json';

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

/** The deletions no approval covers. Each approval covers one, even when two share a name. */
export function unapprovedDeletions(
  deletions: readonly Deletion[],
  approved: readonly Approval[]
): Deletion[] {
  return withoutMatches(deletions, approved);
}

/** Everything to fix before the change can merge; an empty list means nothing. */
export function reviewDeletions(
  deletions: readonly Deletion[],
  approved: readonly Approval[]
): string[] {
  const stale = deletions.length > 0 ? withoutMatches(approved, deletions) : [];

  return [
    ...unapprovedDeletions(deletions, approved).map(
      ({ type, name }) =>
        `Unapproved deletion: ${type} ${name}. Restore it in apps/twenty/src or, if it can go for ` +
        `good, add ${example(type, name)} with your reason to ${approvalsFile}.`
    ),
    ...stale.map(
      ({ type, name }) =>
        `Unneeded approval: ${type} ${name} is not deleted. Remove it from ${approvalsFile}.`
    )
  ];
}

/** Checks the content of `approved-deletions.json`. */
export function parseApprovals(content: unknown): Approval[] {
  if (!Array.isArray(content) || !content.every(isApproval))
    throw new Error(
      `${approvalsFile} is missing or malformed. Make it a list whose entries all look like ` +
        `${example('fieldMetadata', 'object.field')}, and write the reason in each.`
    );

  return content;
}

/** Leaves the reason empty, so pasting it unchanged is refused. */
function example(type: string, name: string): string {
  return `{ "type": "${type}", "name": "${name}", "reason": "" }`;
}

function isApproval(entry: unknown): entry is Approval {
  return (
    isObject(entry) &&
    Object.keys(entry).length === 3 &&
    [entry.type, entry.name, entry.reason].every(isText)
  );
}

/** Pairs each item with one match at most and returns those left over. */
function withoutMatches<T extends Deletion>(
  items: readonly T[],
  matches: readonly Deletion[]
): T[] {
  const available = [...matches];

  return items.filter(({ type, name }) => {
    const match = available.findIndex((other) => other.type === type && other.name === name);

    if (match !== -1) available.splice(match, 1);

    return match === -1;
  });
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
  const path = process.argv[2];

  if (!path) throw new Error('Pass the file with the plan, or - to read it from stdin.');

  const plan = await (path === '-' ? Bun.stdin : Bun.file(path)).json().catch((cause: unknown) => {
    throw unreadable(`${path} is not readable as JSON`, cause);
  });
  const approvals: unknown = await Bun.file(new URL(`../../../${approvalsFile}`, import.meta.url))
    .json()
    .catch(() => undefined);
  const deletions = findDeletions(plan);
  const problems = reviewDeletions(deletions, parseApprovals(approvals));

  for (const problem of problems) console.error(problem);

  if (problems.length > 0) process.exitCode = 1;
  else console.log(`Schema deletions: ${deletions.length}, all approved.`);
}
