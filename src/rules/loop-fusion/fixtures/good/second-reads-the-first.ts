const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[], by: number): number => items.reduce((sum, item) => sum + item / by, 0)
export const both = (items: number[]): number => {
  const total = one(items)
  return two(items, total)
}
