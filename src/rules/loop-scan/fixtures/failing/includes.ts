export const flags = (items: number[], all: number[], wanted: number): boolean[] => items.map((item) => all.includes(wanted) && item > 0)
