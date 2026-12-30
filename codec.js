// URL-safe base64 alphabet, 6 bits per character
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

export function pack(numbers, bits) {
  const bin = numbers.map(n => n.toString(2).padStart(bits, '0')).join('');
  return bin.match(/.{1,6}/g).map(c => ALPHABET[parseInt(c.padEnd(6, '0'), 2)]).join('');
}

// The string length reveals the bits per number: with 25 numbers, each bit adds more than 4 characters
export const bitsPerNumber = (string, count) => Math.floor(string.length * 6 / count);

// Returns null if the string is not a valid encoding of `count` numbers.
export function unpack(string, bits, count) {
  if (!/^[\w-]*$/.test(string) || string.length !== Math.ceil(bits * count / 6)) return null;
  const bin = [...string].map(c => ALPHABET.indexOf(c).toString(2).padStart(6, '0')).join('');
  return Array.from({ length: count }, (_, i) => parseInt(bin.slice(i * bits, (i + 1) * bits), 2));
}
