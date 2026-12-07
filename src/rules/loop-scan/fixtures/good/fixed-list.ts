export const flags = (items: number[], wanted: number): boolean[] => items.map((item) => [1, 2].includes(wanted) && item > 0)
