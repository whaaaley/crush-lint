export const matching = (items: number[], others: number[]): number[][] => items.map((item) => others.filter((other) => other > item))
