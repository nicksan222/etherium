/** Drawings in one turn of the couple, as on the disc of 1893. */
const drawings = 13;

const drawingsPerSecond = 11;

const rings = 6;

const topSpeed = 9;

/** Seconds: one ring stands still, spins up, then the others open around it. */
const opening = { still: 0.7, spun: 1.7, rings: 1.5, open: 3.3 };

const waveSeconds = 1.6;

const fullTurn = Math.PI * 2;

const easeOut = (progress: number) => 1 - (1 - Math.min(1, Math.max(0, progress))) ** 4;

export type Picture = {
  frame: number;
  angles: readonly number[];
  /** Radians that a ring crosses while the picture is taken. */
  blur: number;
  reveal: number;
  wave: number;
};

/** The signed angle from one direction to another, the short way around. */
export function turnBetween(from: number, to: number): number {
  const turn = to - from;

  return turn - fullTurn * Math.round(turn / fullTurn);
}

/** How the rings of dancers move over time. Knows nothing about the page that draws them. */
export class Waltz {
  angles: number[] = Array.from({ length: rings }, () => 0);
  speed = 0;
  #seconds = 0;
  #steps = 0;
  #sinceCelebration: number | undefined;

  /** Which of the thirteen drawings to show. */
  get frame(): number {
    return Math.floor(this.#steps) % drawings;
  }

  /** From 0, one ring, to 1, every ring. */
  get reveal(): number {
    return easeOut((this.#seconds - opening.rings) / (opening.open - opening.rings));
  }

  /** How far the new colours have spread, from 0 to 1. */
  get wave(): number {
    return this.#sinceCelebration === undefined ? 0 : easeOut(this.#sinceCelebration / waveSeconds);
  }

  advance(seconds: number): void {
    this.#seconds += seconds;

    if (this.#sinceCelebration !== undefined) this.#sinceCelebration += seconds;

    if (this.#seconds <= opening.still) return;

    if (this.#seconds < opening.spun) this.speed += seconds * 11;
    else this.speed *= Math.exp(-seconds * 1.9);

    this.#steps += seconds * drawingsPerSecond;
    this.angles = this.angles.map((angle, ring) => {
      const speed = 0.075 / (1 + ring * 0.4) + this.speed / (1 + ring * 0.25);

      return angle + (ring % 2 ? -1 : 1) * speed * seconds;
    });
  }

  picture(): Picture {
    const { frame, angles, reveal, wave } = this;
    const blur = Math.min(0.5, Math.max(0, Math.abs(this.speed) - 0.25) * 0.075);

    return { frame, angles, blur, reveal, wave };
  }

  /** For people who asked for less motion: every ring at once, and no blur. */
  stillPicture(): Picture {
    const wave = this.#sinceCelebration === undefined ? 0 : 1;

    return { ...this.picture(), blur: 0, reveal: 1, wave };
  }

  push(speed: number): void {
    if (this.#seconds > opening.spun + 0.5)
      this.speed = Math.max(-topSpeed, Math.min(topSpeed, this.speed + speed));
  }

  celebrate(): void {
    this.#sinceCelebration = 0;
    this.speed = 8;
  }
}
