const one = ({ items }: { items: number[] }): number => items.reduce((sum, item) => sum + item, 0)
const two = ({ items }: { items: number[] }): number => items.reduce((sum) => sum + 1, 0)
export const both = (list: { items: number[] }): number[] => {
  const first = one(list)
  const second = two(list)
  return [first, second]
}
