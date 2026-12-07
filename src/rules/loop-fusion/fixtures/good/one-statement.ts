const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[]): number[] => [one(items), two(items)]
export const pair = (items: number[]): number[] => {
  return [one(items), two(items)]
}
