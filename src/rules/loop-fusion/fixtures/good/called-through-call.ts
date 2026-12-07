const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[]): number[] => {
  const first = one.call(undefined, items)
  const second = two.call(undefined, items)
  return [first, second]
}
