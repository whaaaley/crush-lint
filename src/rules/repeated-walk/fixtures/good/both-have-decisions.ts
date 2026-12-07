export const twice = (items: number[], one: (n: number) => void, two: (n: number) => void): void => {
  for (const item of items) {
    if (item > 0) one(item)
  }
  for (const item of items) {
    if (item < 0) two(item)
  }
}
