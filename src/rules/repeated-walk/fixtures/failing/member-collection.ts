export const twice = (list: { items: number[] }, one: (n: number) => void, two: (n: number) => void): void => {
  list.items.forEach(one)
  list.items.forEach(two)
}
