export const shares = (items: number[], all: number[]): number[] => items.map((item, i) => item / all.reduce((sum, each) => sum + each, 0) + (all[i] ?? 0))
