import { describe, expect, it } from 'vite-plus/test';

import { Waltz, turnBetween } from './waltz';

const after = (seconds: number, waltz = new Waltz()) => {
  for (let frame = 0; frame < seconds * 60; frame++) waltz.advance(1 / 60);

  return waltz;
};

describe('Waltz', () => {
  it('starts still, with only the first ring', () => {
    const waltz = after(0.5);

    expect(waltz.frame).toBe(0);
    expect(waltz.angles.every((angle) => angle === 0)).toBe(true);
    expect(waltz.reveal).toBe(0);
  });

  it('dances through the thirteen drawings once every ring is out', () => {
    const waltz = after(4);
    const frames = new Set<number>();

    for (let count = 0; count < 120; count++) frames.add(after(1 / 60, waltz).frame);

    expect(waltz.reveal).toBe(1);
    expect([...frames].sort((a, b) => a - b)).toEqual([...Array(13).keys()]);
  });

  it('turns neighbouring rings in opposite directions', () => {
    const [first = 0, second = 0] = after(4).angles;

    expect(first).toBeGreaterThan(0);
    expect(second).toBeLessThan(0);
  });

  it('ignores a push while it opens, then limits it', () => {
    const opening = after(0.5);

    opening.push(5);

    expect(opening.speed).toBe(0);

    const dancing = after(4);

    dancing.push(1000);

    expect(dancing.speed).toBe(9);
  });

  it('spreads new colours after a sign-up', () => {
    const waltz = after(4);

    expect(waltz.wave).toBe(0);

    waltz.celebrate();

    expect(after(2, waltz).wave).toBe(1);
  });
});

describe('Waltz.picture', () => {
  it('blurs the rings only while they spin fast', () => {
    const waltz = after(30);

    expect(waltz.picture().blur).toBe(0);

    waltz.push(5);

    expect(waltz.picture().blur).toBeGreaterThan(0.3);
  });

  it('shows every ring, sharp, when nothing may move', () => {
    const waltz = new Waltz();

    expect(waltz.stillPicture()).toMatchObject({ blur: 0, reveal: 1, wave: 0 });

    waltz.celebrate();

    expect(waltz.stillPicture()).toMatchObject({ blur: 0, reveal: 1, wave: 1 });
  });
});

describe('turnBetween', () => {
  it('takes the short way around', () => {
    expect(turnBetween(3.1, -3.1)).toBeCloseTo(2 * Math.PI - 6.2);
    expect(turnBetween(0, 0.5)).toBeCloseTo(0.5);
  });
});
