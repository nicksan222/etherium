/** The longest address that mail can reach. */
const longest = 254;

/** Reads an address somebody typed, in small letters, or `undefined` when mail cannot reach it. */
export function parseEmail(text: string): string | undefined {
  const email = text.trim().toLowerCase();
  const isAddress = /^[\w.!#$&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/.test(email);

  return isAddress && email.length <= longest ? email : undefined;
}
