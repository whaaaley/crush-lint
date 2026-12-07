const items = [1, 2]
export const twice = (one: (n: number) => void): void => {
  items.forEach(one)
  items.forEach(one)
}
