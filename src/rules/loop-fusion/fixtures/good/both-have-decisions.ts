const one = (items: number[]): number => {
  let sum = 0
  for (const item of items) if (item > 0) sum += item
  return sum
}
const two = (items: number[]): number => {
  let sum = 0
  for (const item of items) if (item < 0) sum += item
  return sum
}
export const both = (items: number[]): number[] => {
  const first = one(items)
  const second = two(items)
  return [first, second]
}
