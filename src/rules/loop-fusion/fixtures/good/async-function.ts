const one = async (items: number[]): Promise<number> => items.reduce((sum, item) => sum + item, 0)
const two = async (items: number[]): Promise<number> => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[]): Promise<number>[] => {
  const first = one(items)
  const second = two(items)
  return [first, second]
}
