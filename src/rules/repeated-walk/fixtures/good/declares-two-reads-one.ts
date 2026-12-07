export const twice = (items: number[], one: (n: number) => void): void => {
  items.forEach(one)
  const by = 2,
    unused = 3
  items.forEach((item) => one(item * by))
  one(unused)
}
