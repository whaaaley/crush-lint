const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[]): (() => number)[] => {
  const first = (): number => one(items)
  const second = (): number => two(items)
  return [first, second]
}
