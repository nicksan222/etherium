const separators = /[\s./()–-]/g;

/** One address in lower case, or empty text. */
export function readEmail(value: unknown): string {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';

  return /^[\w.+-]+@(?:[a-z\d-]+\.)+[a-z]{2,}$/.test(email) ? email : '';
}

/** The digits of an Italian number without the country code, or empty text. */
export function readPhone(value: unknown): string {
  if (typeof value !== 'string') return '';

  const digits = value.replaceAll(separators, '').replace(/^(?:\+|00)39/, '');

  return /^(?:0\d{7,10}|3\d{8,9})$/.test(digits) ? digits : '';
}

export function saysEmail(text: string, email: string): boolean {
  const words = text.toLowerCase().split(/[^\w.@+-]+/);

  return words.some((word) => word.replace(/\.+$/, '') === email);
}

export function saysPhone(text: string, phone: string): boolean {
  return text.replaceAll(separators, '').includes(phone);
}
