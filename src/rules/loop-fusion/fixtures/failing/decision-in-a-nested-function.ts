const one = (items: number[]): number[] => items.map((item) => (item > 0 ? 1 : 0))
const two = (items: number[]): number[] => items.map((item) => (item < 0 ? 1 : 0))
export const both = (items: number[]): number[][] => {
  const ones = one(items)
  const twos = two(items)
  return [ones, twos]
}
