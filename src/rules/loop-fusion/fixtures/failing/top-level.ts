const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
declare const items: number[]
export const first = one(items)
export const second = two(items)
