const one = (items: number[]): number => {
  items = items.slice(1)
  return items.reduce((sum, item) => sum + item, 0)
}
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[]): number[] => {
  const first = one(items)
  const second = two(items)
  return [first, second]
}
