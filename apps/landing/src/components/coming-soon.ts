import { requestInvitation } from './invitation';
import { openStage } from './waltz-stage';

const messages = {
  invalid: 'Serve un’email, come nome@posta.it.',
  closed: 'Le iscrizioni aprono tra poco.',
  failed: 'Non è partita. Riprovate tra poco.'
};

function find<Type extends Element>(selector: string, type: new () => Type): Type {
  const element = document.querySelector(`[data-coming-soon] ${selector}`);

  if (!(element instanceof type)) throw new Error(`The page has no ${selector}.`);

  return element;
}

const form = find('form', HTMLFormElement);

const email = find('input', HTMLInputElement);

const trap = find('.trap', HTMLInputElement);

const submit = find('form button', HTMLButtonElement);

const status = find('[role=status]', HTMLElement);

const welcome = find('.welcome', HTMLElement);

const pause = find('.pause', HTMLButtonElement);

const invitation = status.textContent;

const main = find('section', HTMLElement).parentElement;

const stage = openStage(
  find('canvas', HTMLCanvasElement),
  find('section', HTMLElement),
  main?.dataset['couples'] ?? ''
).catch((error: unknown) => {
  // The page works without its dancers.
  console.error(error);

  return undefined;
});

let paused = false;

function setPaused(value: boolean): void {
  paused = value;
  main?.style.setProperty('--dance', paused ? 'paused' : 'running');
  pause.textContent = paused ? 'Riprendi il giro' : 'Ferma il giro';
  void stage.then((waltz) => waltz?.pause(paused));
}

function welcomeGuest(): void {
  find('.welcome span', HTMLElement).textContent = email.value.trim();
  form.hidden = true;
  welcome.hidden = false;
  welcome.focus();
  setPaused(false);
  void stage.then((waltz) => waltz?.celebrate());
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;

  const url = form.getAttribute('action') ?? undefined;
  const outcome = await requestInvitation({
    email: email.value,
    trap: trap.value,
    url,
    send: (target, init) => fetch(target, init)
  });

  submit.disabled = false;

  if (outcome === 'accepted') return welcomeGuest();

  status.textContent = messages[outcome];
  email.setAttribute('aria-invalid', String(outcome === 'invalid'));
  email.focus();
});

email.addEventListener('input', () => {
  status.textContent = invitation;
  email.removeAttribute('aria-invalid');
});

pause.hidden = false;
pause.addEventListener('click', () => setPaused(!paused));
