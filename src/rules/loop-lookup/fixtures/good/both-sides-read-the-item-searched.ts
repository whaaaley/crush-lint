export const mirrored = (items: number[], pairs: { a: number; b: number }[]): boolean[] => items.map(() => pairs.some((pair) => pair.a === pair.b))
