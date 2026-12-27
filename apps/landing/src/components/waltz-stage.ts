import { Waltz, turnBetween } from './waltz';
import { prepareCanvas } from './waltz-canvas';

type Canvas = NonNullable<Awaited<ReturnType<typeof prepareCanvas>>>;

/** Lets a pointer that crosses the rings spin them, as a hand on the disc would. */
function followPointer(canvas: HTMLElement, picture: Canvas, waltz: Waltz): void {
  let last: { direction: number; time: number } | undefined;

  canvas.addEventListener('pointermove', ({ offsetX, offsetY, timeStamp: time }) => {
    const { center } = picture.layout();
    const direction = Math.atan2(offsetY - center.y, offsetX - center.x);

    if (last && time - last.time < 120) waltz.push(-turnBetween(last.direction, direction) * 1.6);

    last = { direction, time };
  });

  canvas.addEventListener('wheel', ({ deltaY }) => waltz.push(deltaY * 0.004), { passive: true });
}

/** Runs the waltz behind the page. Resolves to nothing where the browser cannot draw it. */
export async function openStage(canvas: HTMLCanvasElement, hub: HTMLElement, sheet: string) {
  const picture = await prepareCanvas(canvas, hub, sheet);

  if (!picture) return undefined;

  const waltz = new Waltz();
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let request = 0;
  let last = 0;

  const draw = () => picture.draw(calm.matches ? waltz.stillPicture() : waltz.picture());

  const show = (now: number) => {
    const moving = !paused && !calm.matches;

    request = 0;

    // A tab left in the background comes back with one long frame.
    if (moving) waltz.advance(Math.min(0.05, (now - last) / 1000));

    last = now;
    draw();

    if (moving) request = requestAnimationFrame(show);
  };

  const refresh = () => {
    if (request) return;

    last = performance.now();
    request = requestAnimationFrame(show);
  };

  draw();

  new ResizeObserver(() => {
    picture.measure();
    refresh();
  }).observe(canvas);
  calm.addEventListener('change', refresh);
  followPointer(canvas, picture, waltz);

  return {
    celebrate() {
      waltz.celebrate();
      refresh();
    },
    pause(value: boolean) {
      paused = value;
      refresh();
    }
  };
}
