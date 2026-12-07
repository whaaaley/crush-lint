const one = (items?: number[]): number | undefined => items?.reduce((sum, item) => sum + item, 0)
const two = (items?: number[]): number | undefined => items?.reduce((sum) => sum + 1, 0)
export const both = (): (number | undefined)[] => {
  const first = one()
  const second = two()
  return [first, second]
}
