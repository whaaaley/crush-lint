export const found = (items: number[], others: { id: number }[], wanted: number): unknown[] => items.map(() => others.find((other) => other.id === wanted))
