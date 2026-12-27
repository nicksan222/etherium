import { expect, test } from 'vite-plus/test';

import type { InvitationRepository, Invitee } from '../repositories/invitation';
import { requestInvitation } from './request-invitation';

const now = new Date('2026-12-27T16:00:00Z');

const earlier = new Date('2026-12-01T10:00:00Z');

function inMemoryPeople(...people: (Invitee & { email: string })[]) {
  const saved = structuredClone(people);

  const invitations: InvitationRepository = {
    findByEmail: async (email) => structuredClone(saved.find((person) => person.email === email)),
    async create(email, requestedAt) {
      if (saved.some((person) => person.email === email)) throw new Error('duplicate');

      saved.push({ id: `person-${saved.length + 1}`, email, requestedAt, inTrash: false });

      return saved.at(-1)!.id;
    },
    async invite(id, requestedAt) {
      Object.assign(
        saved.find((person) => person.id === id)!,
        { requestedAt }
      );
    },
    async restore(id) {
      saved.find((person) => person.id === id)!.inTrash = false;
    }
  };

  return { saved, invitations };
}

const known = { id: 'person-1', email: 'giulia@example.com', requestedAt: null, inTrash: false };

test('adds a person who is not known yet', async () => {
  const { saved, invitations } = inMemoryPeople();

  await requestInvitation({ email: ' Giulia@Example.com ', trap: '', now }, invitations);

  expect(saved).toEqual([{ ...known, requestedAt: now }]);
});

test('marks a person we already know', async () => {
  const { saved, invitations } = inMemoryPeople(known);

  await requestInvitation({ email: known.email, trap: '', now }, invitations);

  expect(saved).toEqual([{ ...known, requestedAt: now }]);
});

test('keeps the date of the first request', async () => {
  const { saved, invitations } = inMemoryPeople({ ...known, requestedAt: earlier });

  await requestInvitation({ email: known.email, trap: '', now }, invitations);

  expect(saved).toEqual([{ ...known, requestedAt: earlier }]);
});

test('takes a person who asks again out of the trash', async () => {
  const { saved, invitations } = inMemoryPeople({ ...known, requestedAt: earlier, inTrash: true });

  await requestInvitation({ email: known.email, trap: '', now }, invitations);

  expect(saved).toEqual([{ ...known, requestedAt: now }]);
});

test('accepts two simultaneous requests for the same address', async () => {
  const { saved, invitations } = inMemoryPeople(known);
  let searches = 0;

  const late: InvitationRepository = {
    ...invitations,
    findByEmail: async (email) =>
      (searches += 1) === 1 ? undefined : invitations.findByEmail(email)
  };

  await requestInvitation({ email: known.email, trap: '', now }, late);

  expect(saved).toEqual([{ ...known, requestedAt: now }]);
});

test('fails when Twenty cannot save the person', async () => {
  const { invitations } = inMemoryPeople();
  const offline = new Error('offline');

  await expect(
    requestInvitation(
      { email: known.email, trap: '', now },
      { ...invitations, create: () => Promise.reject(offline) }
    )
  ).rejects.toBe(offline);
});

test('saves nothing when a robot fills in the hidden field', async () => {
  const { saved, invitations } = inMemoryPeople();

  await requestInvitation({ email: known.email, trap: 'https://spam.example', now }, invitations);

  expect(saved).toEqual([]);
});

test('refuses what is not an address', async () => {
  const { saved, invitations } = inMemoryPeople();

  await expect(
    requestInvitation({ email: 'giulia', trap: '', now }, invitations)
  ).rejects.toMatchObject({ code: 'EMAIL_INVALID' });
  expect(saved).toEqual([]);
});
