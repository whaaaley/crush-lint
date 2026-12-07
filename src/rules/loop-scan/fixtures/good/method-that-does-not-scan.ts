export const prices = (items: number[], price: Map<string, number>): number[] => items.map((item) => item * (price.get('each') ?? 0))
