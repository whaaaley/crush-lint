export const twice = (list: { items: number[] }, one: (n: number) => void, two: (n: number) => void): void => {
  list.items.forEach(one)
  console.log('between')
  list.items.forEach(two)
}
