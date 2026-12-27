import { expect, test } from 'vite-plus/test';

import { venueJudge } from './venue-judge';

const subject = { request: 'Villa con giardino', description: 'Villa con parco.' };

const answer = (rating: unknown) => Response.json({ model: 'jev-1.16.0', answers: { rating } });

const good = {
  type: 'choice',
  choice: 'GOOD',
  probabilities: { GOOD: 0.8, TO_CHECK: 0.15, POOR: 0.05 },
  confidence: 0.7
};

async function judge(respond: () => Response) {
  const requests: { url: string; init: RequestInit }[] = [];
  const judgement = await venueJudge('secret', async (input, init) => {
    requests.push({ url: String(input), init: init! });

    return respond();
  }).judge(subject);

  return { judgement, requests };
}

test('asks one question and reads the probability of the answer', async () => {
  const { judgement, requests } = await judge(() => answer(good));

  expect(judgement).toEqual({ rating: 'GOOD', probability: 0.8 });
  expect(requests).toMatchObject([
    {
      url: 'https://api.typesafe.ai/v1/systemone',
      init: { method: 'POST', headers: { authorization: 'Bearer secret' } }
    }
  ]);
  expect(JSON.parse(String(requests[0]!.init.body))).toMatchObject({
    model: 'jev-1.16.0',
    state: JSON.stringify(subject),
    questions: { rating: { type: 'choice', criteria: { GOOD: expect.any(String) } } }
  });
});

test('sends nothing without a key', async () => {
  const request = () => Promise.reject(new Error('Nothing should be sent'));

  expect(await venueJudge('', request).judge(subject)).toBeNull();
});

test.each([
  ['a refusal', () => new Response('', { status: 401 })],
  ['another choice', () => answer({ ...good, choice: 'toString' })],
  ['no probability', () => answer({ choice: 'GOOD' })],
  ['no answer', () => Response.json({})],
  ['a body that is not JSON', () => new Response('busy')]
])('has no judgement after %s', async (_, respond) => {
  expect((await judge(respond)).judgement).toBeNull();
});
