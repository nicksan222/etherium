import type { InteractionRepository } from '../repositories/interaction';

/**
 * Puts an interaction in the history of the venue or the supplier its request is for. It reads the
 * interaction again, so running twice or late never replaces what a person chose.
 */
export async function linkInteraction(
  id: string,
  interactions: InteractionRepository
): Promise<void> {
  const interaction = await interactions.find(id);

  if (!interaction?.eventRequest) return;

  const { eventRequest } = interaction;
  const venueId = interaction.venueId ?? eventRequest.venueId;
  const supplierId = interaction.supplierId ?? eventRequest.supplierId;

  if (venueId === interaction.venueId && supplierId === interaction.supplierId) return;

  await interactions.link(id, { venueId, supplierId });
}
