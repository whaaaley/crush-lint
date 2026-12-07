declare const run: (items: number[], walk: (items: number[]) => number) => number
const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[]): number[] => {
  const first = run(items, one)
  const second = run(items, two)
  return [first, second]
}
