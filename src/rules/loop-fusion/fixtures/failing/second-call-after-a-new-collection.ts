const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[], others: number[]): number[] => {
  const first = one(items)
  const pair = [two(others), two(items)]
  return [first, ...pair]
}
