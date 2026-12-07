const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
export const both = (items: number[]): number[] => {
  const first = one(items)
  const second = one(items)
  return [first, second]
}
