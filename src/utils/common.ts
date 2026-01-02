
/**
 * Capitalizes the first character of a string.
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Creates a unique ID with an optional prefix.
 * Uses a simple counter + random persistence strategy or just random.
 * Lodash uniqueId uses a global counter.
 */
let idCounter = 0;
export function uniqueId(prefix: string = ''): string {
  const id = ++idCounter;
  return `${prefix}${id}`;
}

/**
 * Shuffles an array using Fisher-Yates algorithm.
 * Returns a new array to be safe (immutable-ish).
 */
export function shuffle<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}
