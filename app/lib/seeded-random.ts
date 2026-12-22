/*
 * A random generator that always gives the same numbers for the same seed.
 * The pond drawing uses it to place grass, stones and flowers: they look
 * scattered by hand, but never change between visits.
 */
export function makeRandom(seed: number) {
  let value = seed;
  // Skip the first few numbers: small seeds start out too alike.
  for (let i = 0; i < 5; i++) value = (value * 16807) % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}
