/**
 * Stable hue (0–359) for a string — FNV-1a, so similar names still land on
 * well-spread hues. Used for avatar and community monogram tints.
 */
export function hueFromString(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % 360;
}
