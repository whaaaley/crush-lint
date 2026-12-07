export const twice = (list: { items: number[]; others: number[] }, one: (n: number) => void, two: (n: number) => void): void => {
  list.items.forEach(one)
  list.others.forEach(two)
}
