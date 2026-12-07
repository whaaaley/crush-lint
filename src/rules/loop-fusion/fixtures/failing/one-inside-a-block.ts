const one = (items: number[]): number => items.reduce((sum, item) => sum + item, 0)
const two = (items: number[]): number => items.reduce((sum) => sum + 1, 0)
export const both = (items: number[], isSecond: boolean, log: (n: number) => void): void => {
  log(one(items))
  if (isSecond) {
    log(two(items))
  }
}
