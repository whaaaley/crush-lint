const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
declare const fresh: () => number[]
export const both = (items: number[]): number[] => {
  const first = one(items)
  const pair = [two(fresh()), two(items)]
  return [first, ...pair]
}
