/**
 * Creates a record with a unique key, or finds the one an earlier attempt created. Twenty gives a
 * duplicate the same code as any wrong input, so the key is looked up instead.
 */
export async function createOnce(
  create: () => Promise<string>,
  find: () => Promise<string | undefined>
): Promise<{ id: string; created: boolean }> {
  try {
    return { id: await create(), created: true };
  } catch (error) {
    const id = await find();

    if (!id) throw error;

    return { id, created: false };
  }
}

type DeletedFilter = { deletedAt: { is: 'NULL' | 'NOT_NULL' } };

/** A record in the trash still holds its unique key, and Twenty hides it unless a filter asks. */
export const alsoDeleted: { or: DeletedFilter[] } = {
  or: [{ deletedAt: { is: 'NULL' } }, { deletedAt: { is: 'NOT_NULL' } }]
};
