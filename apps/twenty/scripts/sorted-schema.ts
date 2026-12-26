/**
 * Puts a GraphQL schema in alphabetical order. Twenty prints types and fields in an order that
 * changes from one installation to the next, which would look like a change of the schema.
 */
export function sortSchema(schema: string): string {
  const definitions = schema.trim().split(/\n\n(?=\S)/);

  return `${sortByName(definitions.map(sortMembers)).join('\n\n')}\n`;
}

/** Sorts the fields of a type or the values of an enum, each with its description. */
function sortMembers(definition: string): string {
  return definition.replace(/ \{\n([^]*)\n\}$/, (_, body: string) => {
    const members = body.match(/(?: {2}"""[^]*?"""\n)? {2}\S.*/g) ?? [];

    return ` {\n${sortByName(members).join('\n\n')}\n}`;
  });
}

function sortByName(blocks: string[]): string[] {
  return blocks.toSorted((a, b) => (nameOf(a) < nameOf(b) ? -1 : 1));
}

/** The first line after the description, such as `type Person {`. */
function nameOf(block: string): string {
  return block.replace(/^\s*"""[^]*?"""\n/, '').trimStart();
}
