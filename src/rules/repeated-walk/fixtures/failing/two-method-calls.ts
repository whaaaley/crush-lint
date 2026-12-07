export const twice = (items: number[], one: (n: number) => void, two: (n: number) => void): void => {
  items.forEach(one)
  items.forEach(two)
}
